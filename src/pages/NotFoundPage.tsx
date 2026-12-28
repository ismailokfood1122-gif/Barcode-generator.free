interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const link = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center space-y-5">
      <p className="text-sm font-semibold tracking-wide text-blue-700">404</p>
      <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
        Page not found
      </h1>
      <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
        The page you are looking for does not exist or may have moved.
        Create a QR code, scan one, or browse our guides instead.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={link('/')}
          className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
        >
          QR Code Generator
        </a>
        <a
          href="/scanner"
          onClick={link('/scanner')}
          className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors"
        >
          QR Code Scanner
        </a>
        <a
          href="/guides"
          onClick={link('/guides')}
          className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:border-blue-600 hover:text-blue-700 rounded-lg transition-colors"
        >
          QR Code Guides
        </a>
      </div>
    </div>
  );
}
