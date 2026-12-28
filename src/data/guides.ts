export interface GuideSection { heading: string; paragraphs: string[]; }
export interface GuideArticle { slug: string; title: string; description: string; h1: string; summary: string; sections: GuideSection[]; }

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    "description": "Compare static and dynamic QR codes on editing, tracking, cost, and lifespan to choose the right type for menus, packaging, business cards, and posters.",
    "h1": "Static vs Dynamic QR Codes: Which Should You Use?",
    "sections": [
      {
        "heading": "What a static QR code is",
        "paragraphs": [
          "A static QR code encodes the final content itself, such as a website address, plain text, Wi-Fi details, or contact information. When someone scans it, their phone reads that content directly from the pattern. There is no intermediate server, account, or redirect involved, which is why static codes keep working for as long as the printed code remains readable and the destination itself still exists.",
          "QR Smart Hub creates static QR codes in your browser. You enter the content, choose colours and an optional logo, set the error correction level, and download the result as a PNG, JPG, or SVG. Because the content is fixed in the pattern, a static code cannot be edited after you generate it, and it cannot report how many times it was scanned."
        ]
      },
      {
        "heading": "What a dynamic QR code adds",
        "paragraphs": [
          "A dynamic QR code encodes a short redirect address instead of your final destination. When someone scans it, the service behind that address forwards them to the page you have currently set. That extra layer is what makes editing possible: you can change the destination in a dashboard without reprinting the code, as long as the redirect service stays active.",
          "Dynamic services can also record scan counts and related details such as approximate time or device type, because every scan passes through their server. Those features usually require an account and often a paid plan. If the subscription lapses or the provider closes, the redirect may stop working even though the printed pattern itself is undamaged."
        ]
      },
      {
        "heading": "Cost, control, and lifespan",
        "paragraphs": [
          "Static codes are simple and durable. There is nothing to renew, no dashboard to maintain, and no third party deciding whether your code still resolves. That makes them well suited to permanent information: a website homepage, a Wi-Fi network that rarely changes, a business card, or packaging with a long shelf life.",
          "Dynamic codes trade that independence for flexibility. They suit campaigns where the destination changes often, printed material you cannot easily replace, or situations where scan statistics genuinely guide decisions. Before committing, check what happens if you cancel, whether you can export your data, and whether the redirect domain looks trustworthy to people about to scan it."
        ]
      },
      {
        "heading": "How to choose for common uses",
        "paragraphs": [
          "Choose static when the content is stable and you want the code to work indefinitely without ongoing cost. Examples include linking to a fixed product page, sharing contact details, joining a home or office Wi-Fi network, or opening a WhatsApp chat with a number you expect to keep. If the information later changes, you simply generate and print a new code.",
          "Choose dynamic when you know the destination will change or when measurement matters more than permanence. A restaurant that updates its menu address, an event poster reused for different dates, or a large print run tied to a campaign are typical cases. Weigh the subscription cost against the cost of reprinting, rather than assuming dynamic is automatically better."
        ]
      },
      {
        "heading": "Before you publish either type",
        "paragraphs": [
          "Whichever type you pick, test the finished code before printing or sharing it widely. Scan it with more than one phone if possible, check that the destination opens correctly, and confirm the content is exactly what you intended. The QR Smart Hub scanner can check a code from your camera or from an uploaded image, which is useful for verifying a downloaded file.",
          "Also think about density. Long web addresses and large blocks of text produce busier patterns that need more print size and better contrast to scan reliably. Shortening the content where you can, keeping strong contrast, and leaving a clear quiet zone around the code will help both static and dynamic codes scan on the first try."
        ]
      }
    ],
    "slug": "static-vs-dynamic-qr-codes",
    "summary": "Static QR codes store your content directly and never expire, while dynamic codes point to a redirect you can edit and track. The right choice depends on whether the destination may change after printing.",
    "title": "Static vs Dynamic QR Codes: Which Should You Use? | QR Smart Hub"
  },
  {
    "description": "Create a Wi-Fi QR code guests can scan to join your network without typing a password, with tips on security type, hidden networks, and safe sharing.",
    "h1": "How to Create a Wi-Fi QR Code",
    "sections": [
      {
        "heading": "What a Wi-Fi QR code contains",
        "paragraphs": [
          "A Wi-Fi QR code is a static code that encodes your network details in a standard text format phones recognise. It includes the network name, known as the SSID, the password, and the security type, such as WPA or WPA2. When a guest scans it, their phone offers to join that network without them typing a long password by hand.",
          "Because the password sits inside the pattern, treat the code like the password itself. Anyone who photographs it can decode the credentials later, and the code cannot be edited or revoked on its own. If you need to cut off access, you must change the Wi-Fi password and generate a fresh code for everyone else."
        ]
      },
      {
        "heading": "Gather the correct network details",
        "paragraphs": [
          "Start by confirming the exact SSID and password from your router settings or a device that is already connected. Network names and passwords are case-sensitive, and a single wrong character will stop guests joining. Note whether your network uses WPA, WPA2, or WPA3, and whether it is an open network with no password at all.",
          "Many homes and businesses run separate bands or a dedicated guest network. For visitors, a guest network is usually the safer choice because it keeps them away from printers, computers, and smart devices on your main network. Decide which network you are sharing before you generate anything, not after the code is already printed."
        ]
      },
      {
        "heading": "Create and download the code",
        "paragraphs": [
          "In the QR Smart Hub generator, select the Wi-Fi option and enter the SSID, password, and security type exactly as they appear in your router settings. If your network name is hidden and does not broadcast, mark it as hidden so phones know to look for it. Processing happens locally in your browser, so your password is not sent to a server to build the code.",
          "Choose a size and format that suit where the code will live. PNG or JPG works well for a framed card or a screen, while SVG stays sharp for printed signs at any size. Keep strong contrast between the code and its background, and if you add a logo, use a higher error correction level so the code still scans."
        ]
      },
      {
        "heading": "Test it before sharing",
        "paragraphs": [
          "Test the code with a phone that is not already connected to the network, or forget the network on your own phone first so the test is genuine. Scan the printed or displayed version at the distance guests will use, and confirm the phone joins without asking for a password. Testing the downloaded image with the QR Smart Hub scanner is a quick way to check the encoded details.",
          "If the scan fails, re-check the SSID spelling, the password, and the security type before changing anything else. A mismatch in security type is a common cause, especially on older routers. Also make sure the code is printed large enough, is not stretched or cropped, and has a clear blank margin around all four sides."
        ]
      },
      {
        "heading": "Share it safely",
        "paragraphs": [
          "Place the code where intended guests can reach it, such as inside a home, at a reception desk, or in a guest room, rather than posting it publicly online. A public photo of the code effectively publishes your password. For cafés and rentals, a guest network with a password you rotate periodically limits the damage if the code spreads further than planned.",
          "When you change the router password, replace every printed copy and discard the old ones. Remember that the old code still contains the old password, so it simply stops working once the password changes. Keeping a note of where you placed copies makes that update much easier when the time comes."
        ]
      }
    ],
    "slug": "how-to-create-wifi-qr-code",
    "summary": "A Wi-Fi QR code stores your network name, password, and security type so guests can join by scanning instead of typing. Create one carefully, because anyone who scans it can see and reuse those credentials.",
    "title": "How to Create a Wi-Fi QR Code for Guests | QR Smart Hub"
  },
  {
    "description": "Make a WhatsApp QR code using a wa.me link so customers can start a chat without saving your number, plus tips on prefilled messages and testing.",
    "h1": "WhatsApp QR Code Guide",
    "sections": [
      {
        "heading": "How a WhatsApp QR code works",
        "paragraphs": [
          "The simplest WhatsApp QR code is a static code containing a wa.me link. That link includes your phone number in full international format, without spaces, brackets, plus signs, or leading zeros. When someone scans the code, their phone opens WhatsApp and starts a conversation with that number, even if they have never saved you as a contact.",
          "This is different from the personal QR code inside the WhatsApp app, which is designed for adding contacts in person. A wa.me link works well on posters, packaging, receipts, business cards, and shop windows, because anyone with WhatsApp can scan it. The code itself is static, so if your number changes, you will need to generate and print a new one."
        ]
      },
      {
        "heading": "Build your wa.me link correctly",
        "paragraphs": [
          "Write your number with its country code first, followed by the rest of the number with no formatting characters. For example, a number shown locally with a leading zero should drop that zero once the country code is included. Double-check every digit, because a single mistake sends customers to the wrong person or to a number that does not use WhatsApp.",
          "You can also add a prefilled message so the chat opens with text already typed, ready for the customer to send. Keep it short and useful, such as asking about opening hours or requesting a quote. The message must be URL-encoded, meaning spaces and punctuation are converted into a form browsers understand, so let a generator handle that step for you."
        ]
      },
      {
        "heading": "Generate the code with QR Smart Hub",
        "paragraphs": [
          "In the QR Smart Hub generator, choose the WhatsApp option if available, or paste your finished wa.me link as a website address. Enter the number carefully, add your optional prefilled message, then customise the colours or add a small logo if it suits your branding. Download the result as PNG or JPG for everyday use, or SVG for large printed signage.",
          "Keep the design practical. Strong contrast matters more than decoration, and a logo should stay small with a higher error correction level selected. A short prefilled message also helps, because longer links create denser QR patterns that need a larger print size to scan reliably from a distance."
        ]
      },
      {
        "heading": "Test before you print or post",
        "paragraphs": [
          "Scan the finished code with a phone that is not the number in the link, and confirm WhatsApp opens a chat with the right account and the expected prefilled text. You can also check the downloaded image with the QR Smart Hub scanner, using either your camera or an uploaded file, to verify exactly what the code contains before printing a batch.",
          "If the chat opens to the wrong number, re-check the country code and digit order. If WhatsApp reports the number is invalid, the account may not be registered on WhatsApp, or the number may still contain formatting characters. Fix the link first, then regenerate the code rather than editing the image by hand."
        ]
      },
      {
        "heading": "Use it well for customers",
        "paragraphs": [
          "Place the code where people naturally pause and have their phone in hand: at a counter, on a table card, on packaging, or beside a social media post. Add a short instruction such as scan to chat on WhatsApp, and show the phone number in plain text nearby for people who prefer to type it or whose camera struggles.",
          "Set expectations about replies. If you only answer during business hours, say so next to the code or in your WhatsApp greeting message. A static WhatsApp code cannot track scans or be edited later, so if you move to a new number, replace printed copies promptly and keep the old number active until the changeover is complete."
        ]
      }
    ],
    "slug": "whatsapp-qr-code-guide",
    "summary": "A WhatsApp QR code usually encodes a wa.me link containing your phone number, so scanning it opens a chat with you directly. Adding a prefilled message makes it even easier for customers to say hello.",
    "title": "WhatsApp QR Code Guide: Start Chats by Scanning | QR Smart Hub"
  },
  {
    "description": "Create a vCard QR code that saves your name, phone, email, and company to a phone in one scan, with advice on which fields to include and test.",
    "h1": "vCard QR Code Guide",
    "sections": [
      {
        "heading": "What a vCard QR code does",
        "paragraphs": [
          "A vCard QR code encodes contact information in the vCard format that phones and address book apps already understand. When someone scans it, their phone shows your details and offers to save them as a new contact. That removes the slow, error-prone step of typing a name, number, and email address from a printed card.",
          "The code is static, which means the details live inside the pattern itself. It works without a website, account, or internet connection, and it never expires. The trade-off is that it cannot be edited or tracked after printing, so if your phone number or job title changes, you need to generate a new code and replace the old one."
        ]
      },
      {
        "heading": "Choose the fields worth including",
        "paragraphs": [
          "At a minimum, include your full name, one phone number, and an email address. Most people also add their job title, company or organisation, and a website. A work address can help if clients visit you in person, but leave it out if you work from home and would rather not share it with everyone who scans the card.",
          "Every field you add makes the QR pattern denser, because there is more data to store. Dense codes need to be printed larger and scanned more carefully, which matters on a small business card. Be selective: include the details a new contact genuinely needs, and let your website carry the longer story about what you do."
        ]
      },
      {
        "heading": "Enter details in the right format",
        "paragraphs": [
          "Write your name as you want it to appear in someone's address book, and split first and last names correctly if the generator asks for them separately. Enter phone numbers in full international format with the country code, so the saved contact still works when the person travels or calls from another country.",
          "Check email and website addresses character by character, and use the full website address including the https prefix. In the QR Smart Hub generator, fill in the vCard fields, then choose colours and an optional logo. If you add a logo or expect the card to get scuffed, pick a higher error correction level and download a PNG or SVG for crisp printing."
        ]
      },
      {
        "heading": "Test the saved contact, not just the scan",
        "paragraphs": [
          "Scanning successfully is only half the test. Save the contact on your own phone and open it to confirm every field landed in the right place: the name displays properly, the phone number dials correctly, and the email and website links work. Then delete the test contact so it does not confuse you later.",
          "Try the code at its final printed size, not just enlarged on screen. A code that scans easily on a monitor may struggle at business card size if it is very dense. You can verify the encoded content with the QR Smart Hub scanner by uploading the downloaded image, and test the physical card with a second phone if one is available."
        ]
      },
      {
        "heading": "Where vCard codes work best",
        "paragraphs": [
          "Business cards are the classic use, but vCard codes also suit conference badges, shop counters, vehicle signage, CVs, and email signatures. In each case, add a short prompt such as scan to save my contact, so people understand what the code does before they point a camera at it. Showing your name and number in plain text alongside remains a useful fallback.",
          "Think about privacy before sharing widely. Anyone who scans or photographs the code receives every field you included, and you cannot withdraw it afterwards. For public displays, consider including only work contact details. For one-to-one networking, a fuller card is usually fine and saves the other person real effort."
        ]
      }
    ],
    "slug": "vcard-qr-code-guide",
    "summary": "A vCard QR code stores contact details in a standard format phones can save straight to the address book. It is ideal for business cards, name badges, and email signatures.",
    "title": "vCard QR Code Guide: Share Contact Details by Scan | QR Smart Hub"
  },
  {
    "description": "Work out the right QR code print size using the 10:1 scanning distance rule, plus guidance on resolution, quiet zones, contrast, and testing proofs.",
    "h1": "QR Code Print Size Guide",
    "sections": [
      {
        "heading": "The 10:1 scanning distance rule",
        "paragraphs": [
          "The most practical sizing guideline is a ratio of about 10:1 between scanning distance and code width. In other words, divide the distance from which people will scan by ten to get a minimum code size. If customers scan from roughly one metre away, the code should be at least ten centimetres wide. From thirty centimetres, as with a table card, three centimetres may be enough.",
          "Treat this as a starting point rather than a guarantee. Phone cameras, lighting, print quality, and how dense the code is all affect the result. When in doubt, print larger than the minimum. A code that is slightly too big is a minor design compromise, while a code that is too small simply fails for the people you printed it for."
        ]
      },
      {
        "heading": "Match size to the setting",
        "paragraphs": [
          "For business cards and product labels, where people hold the item close, a code around two to three centimetres wide usually works if the content is short. Flyers and table tents scanned at arm's length are safer at three to five centimetres. Posters on a wall need more, often ten centimetres or larger, depending on how close people can stand.",
          "Think about barriers and movement too. A code behind glass, across a counter, or on a moving vehicle needs extra size because people cannot position their phone ideally. If the code appears on packaging that will be curved or handled roughly, give it more room and a higher error correction level so minor damage does not stop it scanning."
        ]
      },
      {
        "heading": "Density, resolution, and file format",
        "paragraphs": [
          "Long web addresses and detailed contact cards produce denser patterns with smaller individual squares, which need more print size to resolve. Shortening the content where you can is one of the easiest ways to make a code scan better at a given size. Before printing, zoom in on the file and check the squares look crisp rather than blurred or uneven.",
          "For print, download an SVG from QR Smart Hub whenever possible, because vector files scale to any size without losing sharpness. If you use PNG or JPG instead, generate it at a generous pixel size for the final print dimensions, and avoid stretching a small image. Never crop into the code or squash it out of square, as distorted proportions can prevent scanning."
        ]
      },
      {
        "heading": "Quiet zone, contrast, and finish",
        "paragraphs": [
          "Every QR code needs a quiet zone, a blank margin around all four sides, so the camera can tell where the code begins and ends. Leave at least the width of a few modules of clear space, and do not place text, borders, or artwork inside that margin. Many failed scans trace back to a quiet zone that was trimmed away during design.",
          "Keep strong contrast, ideally a dark code on a light background. Reversed or low-contrast colour combinations may look stylish but scan poorly, especially in dim light. Matte finishes generally scan better than glossy ones, which can reflect overhead lights. If you add a logo, keep it small, centre it, and raise the error correction level to compensate."
        ]
      },
      {
        "heading": "Proof and test before the full run",
        "paragraphs": [
          "Print one proof at the exact final size, on the actual material if possible, and scan it from the real distance in realistic lighting. Test with more than one phone, including an older model if you can, because camera quality varies. The QR Smart Hub scanner can also verify an uploaded image, which helps confirm the content before anything goes to print.",
          "If scanning is slow or unreliable, increase the size, simplify the content, improve contrast, or restore the quiet zone, then proof again. Checking one proof costs almost nothing compared with reprinting a full run of posters, packaging, or cards. Once the proof scans instantly from the intended distance, you can print with confidence."
        ]
      }
    ],
    "slug": "qr-code-print-size-guide",
    "summary": "A useful rule is the 10:1 ratio: the scanning distance should be no more than about ten times the width of the QR code. Print larger for posters, keep a clear quiet zone, and always test a proof.",
    "title": "QR Code Print Size Guide: How Big Should It Be? | QR Smart Hub"
  },
  {
    "slug": "qr-code-error-correction-explained",
    "title": "QR Code Error Correction Explained: L, M, Q and H | QR Smart Hub",
    "description": "Learn how QR error correction levels L, M, Q and H work, when to choose each one, and how they affect size, logos and print reliability today.",
    "h1": "QR Code Error Correction Explained",
    "summary": "Error correction lets a QR code keep scanning even when part of it is damaged, dirty or covered by a logo. Choosing the right level balances reliability against how dense and large the code needs to be.",
    "sections": [
      {
        "heading": "What error correction actually does",
        "paragraphs": [
          "A QR code does not store your link or text only once. Alongside the main data, it includes extra mathematical information that lets a scanner reconstruct missing pieces. If a corner is scratched, a fold crosses the print, or glare hides a few modules, the phone can often fill the gaps and still read the original content correctly.",
          "This safety net is why QR codes work well on packaging, posters and table cards, where real-world conditions are rarely perfect. It is not magic, however. Once too much of the pattern is missing or distorted, no scanner can recover the data, which is why good print quality and sensible sizing still matter."
        ]
      },
      {
        "heading": "The four levels: L, M, Q and H",
        "paragraphs": [
          "QR Smart Hub offers the four standard levels. Level L can recover roughly 7 percent of the code, M about 15 percent, Q about 25 percent and H about 30 percent. Those figures describe approximate damage tolerance, not a guarantee that any specific scratch covering that share will scan, because where the damage falls also matters.",
          "Higher correction needs more modules to hold the extra data. For the same link, an H code is usually denser than an L code, with smaller squares packed into the same space. On a small label that density can make scanning harder, so the strongest setting is not automatically the best choice for every job."
        ]
      },
      {
        "heading": "Which level should you choose?",
        "paragraphs": [
          "For a clean digital graphic shown on a screen, L or M is often enough and keeps the pattern simple. M is a good everyday default for flyers, business cards and documents that will be printed clearly and handled gently. It gives a useful margin for minor marks without making the code unnecessarily complex.",
          "Choose Q or H when the code will face wear, outdoor weather, curved packaging or frequent handling. H is also the usual choice when placing a logo in the centre, because the logo deliberately covers part of the pattern. If the printed size is very small, test carefully, since a dense H code may need to be printed larger to scan quickly."
        ]
      },
      {
        "heading": "Size, content length and density",
        "paragraphs": [
          "Long web addresses and large blocks of text need more modules than short ones. Combining long content with level H produces the densest pattern of all. If scanning feels slow, first shorten the destination address where you can, then increase the printed size rather than simply lowering correction and hoping for the best.",
          "Always leave a clear quiet zone, the blank margin around the code, and keep strong contrast between dark modules and the background. Error correction cannot compensate for a code cropped at the edges, printed in pale colours, or squeezed so small that the camera cannot separate individual squares."
        ]
      },
      {
        "heading": "Test before you publish",
        "paragraphs": [
          "After generating your code in QR Smart Hub, download it as PNG for everyday use, JPG where a smaller image file helps, or SVG when you need crisp scaling for print. Then scan the final version, at its real size and in realistic lighting, with more than one phone if possible.",
          "A quick test with the QR Smart Hub scanner, using either the camera or an uploaded image, confirms the destination is correct before you print hundreds of copies. That one minute of checking is far cheaper than reprinting posters because a dense code only worked on your own phone."
        ]
      }
    ]
  },
  {
    "slug": "qr-code-with-logo-guide",
    "title": "How to Add a Logo to a QR Code Safely | QR Smart Hub",
    "description": "Add a logo to your QR code without breaking scans. Learn the best size, error correction, contrast, file format and testing steps to use every time.",
    "h1": "How to Add a Logo to a QR Code",
    "summary": "A centred logo makes a QR code look branded and trustworthy, but it also covers part of the data. With high error correction, modest logo size and proper testing, you can have both style and reliable scanning.",
    "sections": [
      {
        "heading": "Why logos work at all",
        "paragraphs": [
          "A logo placed in the middle of a QR code hides some of its modules. Scanning still works because error correction can reconstruct the covered information, provided the hidden area stays within the recovery limit. This is a deliberate use of that safety margin, so a logo code has less tolerance left for scratches, folds or poor printing.",
          "That trade-off means logo codes deserve extra care. A design that scans perfectly on your monitor may fail when printed small, placed behind glass, or photographed at an angle in dim light. Treat the logo as a functional part of the code, not just decoration added at the end."
        ]
      },
      {
        "heading": "Use high error correction",
        "paragraphs": [
          "When adding a logo in the QR Smart Hub generator, select error correction level H, which can recover about 30 percent of the code. Level Q, at roughly 25 percent, can work for a very small mark, but H gives the most headroom and is the safer default for branded codes.",
          "Remember that higher correction also makes the pattern denser, especially with a long web address. Keep the destination as short as practical, and give the finished code enough physical size. A slightly larger, simple code will always outperform a tiny, dense one that customers have to struggle with."
        ]
      },
      {
        "heading": "Keep the logo small and clear",
        "paragraphs": [
          "As a starting point, keep the logo to roughly a fifth of the code's width, centred, with a small white border or padding around it. Simple shapes and bold letters survive at small sizes far better than detailed illustrations, thin lines or tiny taglines that turn into a blur.",
          "Avoid covering the three large finder squares in the corners, since scanners use them to locate and orient the code. Keep the modules dark on a light background, preserve the blank quiet zone around the edges, and resist recolouring the whole pattern in pale brand colours that reduce contrast."
        ]
      },
      {
        "heading": "Choose the right download format",
        "paragraphs": [
          "For print, SVG is usually the best choice because it scales to any size without becoming fuzzy, which keeps module edges sharp on posters and packaging. PNG is ideal for documents, slides and websites, while JPG can suit situations where file size matters, though heavy compression may soften edges.",
          "Whatever format you choose, do not stretch the image unevenly or crop into the quiet zone when placing it in your design. Keep the code square, export at a generous resolution, and check the final artwork rather than only the original download, because layout software can accidentally distort images."
        ]
      },
      {
        "heading": "Test like a customer",
        "paragraphs": [
          "Before printing in bulk, scan the finished design at its real size, from a natural distance, and in the lighting where people will actually use it. Try more than one phone, including an older model if you can, and test both the QR Smart Hub camera scanner and an uploaded image of the final file.",
          "If scans are slow, shrink the logo, increase the code size, shorten the link or strengthen contrast, then test again. Small adjustments at this stage protect your print budget and make sure the branded code feels effortless for everyone who points a phone at it."
        ]
      }
    ]
  },
  {
    "slug": "why-qr-code-not-scanning",
    "title": "Why Is My QR Code Not Scanning? 9 Fixes | QR Smart Hub",
    "description": "QR code not scanning? Diagnose blur, glare, contrast, size, damage and density problems, then fix them with these practical checks and tests.",
    "h1": "Why Is Your QR Code Not Scanning?",
    "summary": "Most scanning failures come from a short list of causes: poor contrast, tiny size, glare, damage or an overly dense pattern. Work through these checks in order and you will usually find the culprit quickly.",
    "sections": [
      {
        "heading": "Check size, distance and focus first",
        "paragraphs": [
          "A code printed too small forces the camera to resolve tiny squares from too far away. As a rough guide, a code scanned from about 20 centimetres should be at least 2 centimetres wide, and posters meant to be read across a room need to be much larger. Move closer, hold the phone steady and give autofocus a moment to settle.",
          "Also check that nothing is cropping the code. The blank quiet zone around all four sides helps the scanner find the pattern, so a code trimmed tightly to its edges, overlapped by text or placed over a busy photograph may never register, however good the camera is."
        ]
      },
      {
        "heading": "Contrast and colour problems",
        "paragraphs": [
          "Scanners look for dark modules against a light background. Pale yellow, light grey or pastel brand colours often look elegant to people but nearly invisible to a camera, especially in bright light. Inverted codes, with light modules on a dark background, also fail in some scanning apps.",
          "Stick to black or a very dark colour on white or a pale, plain background. Avoid gradients, shadows and transparency effects across the modules. If your brand colour is essential, use it for the surrounding design or a small centre logo instead of weakening the code itself."
        ]
      },
      {
        "heading": "Glare, blur and print quality",
        "paragraphs": [
          "Glossy lamination, glass frames and shiny packaging reflect light straight into the camera, washing out part of the pattern. Tilt the phone or the printed piece slightly, shade the code, or choose a matte finish for signs that will sit under bright lights or outdoors.",
          "Blur has a similar effect. A low-resolution image enlarged for a poster, a JPG saved with heavy compression, or a screenshot of a screenshot can soften module edges until they merge together. Regenerate the code and download PNG for screen use or SVG for print, then place it at its intended size without stretching."
        ]
      },
      {
        "heading": "Damage, density and the wrong content",
        "paragraphs": [
          "Scratches, folds, dirt, stickers and a logo that is too large can exceed what error correction can repair. Level H tolerates about 30 percent damage, but a tear through a corner finder square can still defeat the scanner. Reprint damaged codes rather than expecting customers to keep trying.",
          "Very long links create dense patterns with tiny modules that need larger print sizes and steadier hands. Shorten the destination where possible. Finally, confirm the code contains what you think it does, because a perfectly scannable code pointing to an expired page feels just as broken to the person scanning it."
        ]
      },
      {
        "heading": "A simple testing routine",
        "paragraphs": [
          "Use the QR Smart Hub scanner to test both ways: point the camera at the printed code, and upload the image file to check the data itself. If the upload works but the camera struggles, the problem is physical, such as size, glare or print quality. If both fail, regenerate the code.",
          "Test with more than one phone, in realistic lighting, before printing in bulk. Since QR Smart Hub creates static codes processed locally in your browser, regenerating a corrected version is quick and free, and far better than leaving customers pointing their phones at a code that never responds."
        ]
      }
    ]
  },
  {
    "slug": "qr-code-safety-guide",
    "title": "QR Code Safety Guide: Scan Without the Risk | QR Smart Hub",
    "description": "Stay safe when scanning QR codes. Learn to check destinations, spot tampered codes, avoid phishing, and protect payments and personal data every day.",
    "h1": "QR Code Safety Guide",
    "summary": "A QR code is just a shortcut, and like any shortcut it can lead somewhere you did not intend. A few seconds spent checking the destination before you tap can prevent phishing, fake payments and unwanted downloads.",
    "sections": [
      {
        "heading": "A QR code hides its destination",
        "paragraphs": [
          "Unlike a printed web address, a QR code does not show where it leads until your phone decodes it. That convenience is exactly what scammers exploit, placing codes on parking meters, restaurant tables, posters and parcels that send people to convincing copies of real payment or login pages.",
          "The code itself is not a virus, and merely scanning one is usually harmless. The risk begins with what you do next: entering card details, signing in, approving a payment or installing an app from an unfamiliar source. Treat every scan as an untrusted link until you have checked it."
        ]
      },
      {
        "heading": "Preview before you open",
        "paragraphs": [
          "Use a scanner that shows the decoded content first, then read the full address carefully before opening it. Check the spelling of the domain, watch for extra words or swapped letters, and be wary of shortened links that conceal the real destination, especially on payment requests.",
          "The QR Smart Hub scanner decodes with your camera or an uploaded image and blocks unsafe schemes, which reduces the chance of a code triggering something unexpected. Even so, a normal-looking web address can still lead to a dishonest page, so the preview habit matters every time."
        ]
      },
      {
        "heading": "Watch for tampered physical codes",
        "paragraphs": [
          "Run a finger over codes in public places. A sticker placed over the original printed code, with slightly misaligned edges or a different finish, is a classic warning sign. If a parking, charging or menu code looks pasted on, ask staff or use the official app or website instead.",
          "Be equally cautious with codes arriving by email, text message or social media, particularly ones creating urgency about fines, deliveries, refunds or account closures. Go directly to the organisation through its known website or app rather than following the code, just as you would with a suspicious link."
        ]
      },
      {
        "heading": "Payments, logins and downloads",
        "paragraphs": [
          "Never enter banking credentials or card details on a page reached from an unexpected QR code. For payments, confirm the recipient name and amount on the final confirmation screen, and stop if anything differs from what you expected, however polished the page looks.",
          "Avoid installing apps through QR codes unless you are certain of the source; official app stores are safer. Likewise, decline requests to grant accessibility access, install profiles or disable security settings. Legitimate menus, tickets and Wi-Fi codes never need that level of control over your phone."
        ]
      },
      {
        "heading": "Creating codes people can trust",
        "paragraphs": [
          "If you publish QR codes, help people verify them. Print the destination address or your business name beside the code, use your own recognisable domain, and place codes where they cannot easily be covered by a stranger's sticker. Check displayed codes regularly for tampering.",
          "QR Smart Hub generates static codes locally in your browser, so the content you encode is exactly what the code contains, with no intermediary redirect you do not control. Pair that transparency with clear labelling, and customers can scan with confidence instead of hesitation."
        ]
      }
    ]
  },
  {
    "slug": "qr-codes-for-restaurants-and-shops",
    "title": "QR Codes for Restaurants and Shops: A Practical Guide | QR Smart Hub",
    "description": "Use QR codes for menus, reviews, ordering and offers in restaurants and shops. Learn placement, sizing, printing and testing tips that work.",
    "h1": "QR Codes for Restaurants and Shops",
    "summary": "QR codes can put menus, reviews, ordering and offers one scan away from your customers. The difference between a code people use and one they ignore usually comes down to placement, size and a destination that loads fast.",
    "sections": [
      {
        "heading": "Start with one clear job",
        "paragraphs": [
          "The best-performing codes do one thing and say so. A table card reading Scan for the menu, a counter sign inviting a review, or packaging linking to care instructions each sets a clear expectation. Vague codes with no label ask customers to gamble, and most will simply not bother.",
          "Link to a page built for phones: large text, fast loading, no forced app download and no account creation before the useful content appears. If the destination frustrates people, they will blame the code and ignore the next one, however well it is printed."
        ]
      },
      {
        "heading": "Menus, ordering and reviews",
        "paragraphs": [
          "For restaurants, a menu code works best when the menu is readable without pinching and zooming, prices are current, and allergen information is easy to find. Keep a few printed menus available too, for guests without phones, flat batteries or accessibility needs. Choice is good service, not a step backwards.",
          "Shops can link shelf-edge codes to sizes, stock, demonstrations or care guides, and receipts to feedback or loyalty sign-up. Review codes at the till work when staff mention them at a happy moment, such as after a compliment, rather than relying on the sign alone."
        ]
      },
      {
        "heading": "Placement and size",
        "paragraphs": [
          "Put codes where people naturally pause: tables, counters, windows, waiting areas and packaging, at a height that is comfortable to scan without bending or reaching. Avoid curved bottles, crumpled bags and spots behind reflective glass unless you have tested them in place.",
          "Match size to scanning distance. Table codes can be modest, window codes meant for passers-by must be large, and every code needs its blank quiet zone and strong contrast. Add a short instruction and your business name beside it, which builds trust and helps if the code is ever damaged."
        ]
      },
      {
        "heading": "Plan for updates with static codes",
        "paragraphs": [
          "QR Smart Hub creates static codes, meaning the destination is fixed inside the pattern and cannot be edited later. That is simple and dependable, but it means a code printed on five hundred table cards will point to the same address forever, so choose that address wisely.",
          "The practical solution is to link to a stable page you control, such as your own menu or offers page, and update the page content whenever prices or dishes change. The printed code stays the same while the information behind it stays fresh, with no reprinting required."
        ]
      },
      {
        "heading": "Print, test and maintain",
        "paragraphs": [
          "Download SVG for professional printing so edges stay sharp at any size, or PNG for in-house documents and signs. Use error correction level Q or H for codes that will be handled, wiped or placed outdoors, and consider a small centre logo only if it still scans instantly at real size.",
          "Before a full print run, test the finished piece with the QR Smart Hub scanner and a couple of different phones, in your actual lighting. Then check displayed codes weekly for wear or tampering stickers. A code that works first time, every time, quietly earns repeat scans and repeat customers."
        ]
      }
    ]
  }
];
