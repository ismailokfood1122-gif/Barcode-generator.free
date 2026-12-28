import { useState, useRef, useEffect, useCallback, type ChangeEvent, type DragEvent } from 'react';
import {
  Camera,
  CameraOff,
  Upload,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { detectQrPayloadType, evaluateScannedLink } from '../utils/urlSafety';

type ScanMode = 'camera' | 'upload';

type JsQrDecoder = typeof import('jsqr').default;

let jsQrPromise: Promise<JsQrDecoder> | null = null;

// Load the QR decoding library on demand so it is code-split out of the
// main bundle and only downloaded when the user actually scans a code.
function loadJsQr(): Promise<JsQrDecoder> {
  if (!jsQrPromise) {
    jsQrPromise = import('jsqr').then((module) => module.default);
  }
  return jsQrPromise;
}

interface ScanResult {
  raw: string;
  source: 'camera' | 'upload';
  timestamp: string;
}

export function QrScanner() {
  const [mode, setMode] = useState<ScanMode>('camera');
  const [cameraPermissionStep, setCameraPermissionStep] = useState<'idle' | 'requesting' | 'active' | 'error'>('idle');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadPreviewUrl, setUploadPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDecodingImage, setIsDecodingImage] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Always clean up camera stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Clean up object URLs on change/unmount
  useEffect(() => {
    return () => {
      if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
    };
  }, [uploadPreviewUrl]);

  const scanVideoFrame = useCallback((jsQR: JsQrDecoder) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !streamRef.current) return;

    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      const width = video.videoWidth;
      const height = video.videoHeight;
      if (width > 0 && height > 0) {
        // Scale down large camera frames for fast decoding
        const scale = Math.min(1, 720 / Math.max(width, height));
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert',
          });
          if (code && code.data) {
            setScanResult({
              raw: code.data,
              source: 'camera',
              timestamp: new Date().toLocaleTimeString(),
            });
            stopCamera();
            setCameraPermissionStep('idle');
            return;
          }
        }
      }
    }

    rafRef.current = requestAnimationFrame(() => scanVideoFrame(jsQR));
  }, [stopCamera]);

  const startCamera = useCallback(
    async (requestedFacing: 'environment' | 'user' = facingMode) => {
      stopCamera();
      setCameraError(null);
      setScanResult(null);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraPermissionStep('error');
        setCameraError(
          'Your browser does not support camera access in this view. Try opening the site directly over HTTPS or use the Upload Image tab.'
        );
        return;
      }

      setCameraPermissionStep('requesting');
      try {
        const jsQR = await loadJsQr();
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: requestedFacing } },
          audio: false,
        });
        streamRef.current = stream;
        setCameraPermissionStep('active');
        setFacingMode(requestedFacing);

        requestAnimationFrame(() => {
          if (videoRef.current && streamRef.current) {
            videoRef.current.srcObject = streamRef.current;
            videoRef.current.play().catch(() => {
              // Autoplay handled by playsInline + muted
            });
            rafRef.current = requestAnimationFrame(() => scanVideoFrame(jsQR));
          }
        });
      } catch (err) {
        stopCamera();
        setCameraPermissionStep('error');
        const message = err instanceof DOMException ? err.name : '';
        if (message === 'NotAllowedError' || message === 'PermissionDeniedError') {
          setCameraError(
            'Camera permission was denied. Allow camera access in your browser settings and try again, or upload a QR code image instead.'
          );
        } else if (message === 'NotFoundError' || message === 'DevicesNotFoundError') {
          setCameraError('No camera was detected on this device. Use the Upload Image tab to scan a saved image.');
        } else {
          setCameraError(
            'Unable to start the camera. Close any other apps using the camera or try uploading an image instead.'
          );
        }
      }
    },
    [facingMode, scanVideoFrame, stopCamera]
  );

  const handleModeSwitch = (nextMode: ScanMode) => {
    if (nextMode !== 'camera') {
      stopCamera();
      setCameraPermissionStep('idle');
    }
    setMode(nextMode);
    setUploadError(null);
    setCameraError(null);
  };

  const decodeImageFile = (file: File) => {
    setUploadError(null);
    setScanResult(null);

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP, or GIF).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setUploadError('Image file must be smaller than 15 MB.');
      return;
    }

    if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
    const objectUrl = URL.createObjectURL(file);
    setUploadPreviewUrl(objectUrl);
    setIsDecodingImage(true);

    const img = new Image();
    img.onload = async () => {
      try {
        const jsQR = await loadJsQr();
        const canvas = document.createElement('canvas');
        const maxDim = 1400;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setUploadError('Could not process image in this browser.');
          setIsDecodingImage(false);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let decoded = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth',
        });

        // If high-res photo failed, retry at a smaller resolution for noisy screenshots/photos
        if (!decoded && Math.max(img.naturalWidth, img.naturalHeight) > 640) {
          const fallbackScale = 640 / Math.max(img.naturalWidth, img.naturalHeight);
          canvas.width = Math.max(1, Math.round(img.naturalWidth * fallbackScale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * fallbackScale));
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const smallerData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          decoded = jsQR(smallerData.data, smallerData.width, smallerData.height, {
            inversionAttempts: 'attemptBoth',
          });
        }

        if (decoded && decoded.data) {
          setScanResult({
            raw: decoded.data,
            source: 'upload',
            timestamp: new Date().toLocaleTimeString(),
          });
        } else {
          setUploadError(
            'No QR code was found in this image. Ensure the code is sharp, well-lit, uncropped, and has a clear border margin.'
          );
        }
      } catch {
        setUploadError('Could not read this image. Please try another PNG or JPG file.');
      } finally {
        setIsDecodingImage(false);
      }
    };
    img.onerror = () => {
      setIsDecodingImage(false);
      setUploadError('Failed to load the uploaded image.');
    };
    img.src = objectUrl;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) decodeImageFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) decodeImageFile(file);
  };

  const handleCopyResult = async () => {
    if (!scanResult) return;
    try {
      await navigator.clipboard.writeText(scanResult.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const payloadInfo = scanResult ? detectQrPayloadType(scanResult.raw) : null;
  const linkSafety = scanResult ? evaluateScannedLink(scanResult.raw) : null;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Mode Switch Tabs */}
      <div className="border-b border-slate-200 bg-slate-50 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div role="tablist" aria-label="Scanner Input Mode" className="inline-flex p-1 bg-slate-200/70 rounded-lg gap-1">
          <button
            role="tab"
            type="button"
            aria-selected={mode === 'camera'}
            onClick={() => handleModeSwitch('camera')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'camera' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Use Camera</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={mode === 'upload'}
            onClick={() => handleModeSwitch('upload')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'upload' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Upload Image</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Scanner viewport / dropzone */}
        <div className="lg:col-span-7 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-slate-200">
          {mode === 'camera' ? (
            <div className="space-y-4">
              <div className="relative bg-slate-900 rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center">
                {cameraPermissionStep === 'active' ? (
                  <>
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    {/* Minimal corner viewfinder guide */}
                    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-52 h-52 sm:w-60 sm:h-60 relative">
                        <span className="absolute top-0 left-0 w-7 h-7 border-t-3 border-l-3 border-blue-400 rounded-tl-md" />
                        <span className="absolute top-0 right-0 w-7 h-7 border-t-3 border-r-3 border-blue-400 rounded-tr-md" />
                        <span className="absolute bottom-0 left-0 w-7 h-7 border-b-3 border-l-3 border-blue-400 rounded-bl-md" />
                        <span className="absolute bottom-0 right-0 w-7 h-7 border-b-3 border-r-3 border-blue-400 rounded-br-md" />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="px-6 py-8 text-center max-w-sm text-white">
                    <Camera className="w-10 h-10 mx-auto text-blue-300 mb-3" aria-hidden="true" />
                    <h3 className="text-base font-semibold">
                      {cameraPermissionStep === 'requesting'
                        ? 'Waiting for camera permission...'
                        : 'Camera Permission Required'}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      We ask before opening your camera. Video frames are decoded locally in your browser and are never recorded or uploaded.
                    </p>
                    <button
                      type="button"
                      disabled={cameraPermissionStep === 'requesting'}
                      onClick={() => startCamera(facingMode)}
                      className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-60"
                    >
                      <Camera className="w-4 h-4" aria-hidden="true" />
                      <span>Allow Camera &amp; Scan</span>
                    </button>
                  </div>
                )}
                <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
              </div>

              {cameraPermissionStep === 'active' && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-600">
                    Point your camera steadily at a QR code to decode it automatically.
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startCamera(facingMode === 'environment' ? 'user' : 'environment')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-blue-500 rounded-lg transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Switch Camera</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopCamera();
                        setCameraPermissionStep('idle');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <CameraOff className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Stop Camera</span>
                    </button>
                  </div>
                </div>
              )}

              {cameraError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cameraError}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors min-h-[280px] flex flex-col items-center justify-center ${
                  isDragging
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-300 bg-slate-50 hover:border-blue-400'
                }`}
              >
                {uploadPreviewUrl && (
                  <img
                    src={uploadPreviewUrl}
                    alt="Uploaded image being scanned for a QR code"
                    className="max-h-40 w-auto object-contain rounded-lg border border-slate-200 bg-white mb-4"
                  />
                )}
                <Upload className="w-8 h-8 text-blue-700 mb-3" aria-hidden="true" />
                <h3 className="text-base font-semibold text-slate-900">
                  {isDecodingImage ? 'Scanning image...' : 'Drop a QR code image here'}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 max-w-sm">
                  Supports PNG, JPG, WebP, and GIF images up to 15 MB. Decoding runs locally in your browser.
                </p>
                <input
                  ref={fileInputRef}
                  id="qr-image-scan-input"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <label
                  htmlFor="qr-image-scan-input"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>{uploadPreviewUrl ? 'Choose Another Image' : 'Select Image File'}</span>
                </label>
              </div>

              {uploadError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-900"
                >
                  <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Scan result */}
        <div className="lg:col-span-5 p-5 sm:p-7 bg-slate-50/70 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Scanned result
            </h3>

            {scanResult && payloadInfo ? (
              <div className="space-y-4">
                <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-blue-800">{payloadInfo.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>Decoded via {scanResult.source === 'camera' ? 'camera' : 'image upload'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{scanResult.timestamp}</span>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="font-mono text-xs sm:text-sm text-slate-900 break-all whitespace-pre-wrap leading-relaxed">
                    {scanResult.raw}
                  </p>
                </div>

                {payloadInfo.parsedFields && payloadInfo.parsedFields.length > 0 && (
                  <dl className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                    {payloadInfo.parsedFields.map((field) => (
                      <div key={`${field.key}-${field.value}`} className="px-4 py-2.5 flex justify-between gap-4 text-sm">
                        <dt className="text-slate-500 shrink-0">{field.key}</dt>
                        <dd className="text-slate-900 font-medium text-right break-all">{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {linkSafety?.warning && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{linkSafety.warning}</span>
                  </div>
                )}

                {linkSafety?.isSafeToOpen && linkSafety.protocol?.startsWith('http') && (
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Check the destination domain above before opening any external link.
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center min-h-[210px] flex flex-col items-center justify-center">
                <p className="text-sm font-medium text-slate-700">
                  No QR code scanned yet
                </p>
                <p className="mt-1.5 text-xs text-slate-500 max-w-xs leading-relaxed">
                  Scan a QR code with your camera or upload an image file to inspect its decoded text and safely open links.
                </p>
              </div>
            )}
          </div>

          {scanResult && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy Result'}</span>
                </button>

                {linkSafety?.isSafeToOpen && linkSafety.normalizedUrl && (
                  <a
                    href={linkSafety.normalizedUrl}
                    target={linkSafety.protocol?.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Open Link</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setScanResult(null);
                  setUploadError(null);
                  if (mode === 'camera') startCamera(facingMode);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scan another code</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
