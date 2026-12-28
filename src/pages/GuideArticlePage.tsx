import { ArrowRight } from 'lucide-react';
import { GUIDE_ARTICLES, type GuideArticle } from '../data/guides';
import { AdSlot } from '../components/AdSlot';
import type { CookieConsentValue } from '../components/Layout';

interface GuideArticlePageProps {
  article: GuideArticle;
  onNavigate: (path: string) => void;
  cookieConsent: CookieConsentValue;
}

export function GuideArticlePage({
  article,
  onNavigate,
  cookieConsent,
}: GuideArticlePageProps) {
  const articleIndex = GUIDE_ARTICLES.findIndex(
    (g) => g.slug === article.slug
  );
  const related = [1, 2, 3].map(
    (offset) => GUIDE_ARTICLES[(articleIndex + offset) % GUIDE_ARTICLES.length]
  );
  const canonical = `https://barcode-generator-free.vercel.app/guides/${article.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1,
    description: article.description,
    author: { '@type': 'Organization', name: 'QR Smart Hub Team' },
    publisher: {
      '@type': 'Organization',
      name: 'QR Smart Hub Team',
      logo: {
        '@type': 'ImageObject',
        url: 'https://barcode-generator-free.vercel.app/favicon.svg',
      },
    },
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    mainEntityOfPage: canonical,
    image: 'https://barcode-generator-free.vercel.app/og-image.svg',
  };
  const link = (path: string) => ({
    href: path,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigate(path);
    },
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-6">
        <a {...link('/guides')} className="text-blue-700 underline underline-offset-2">
          QR Code Guides
        </a>{' '}
        <span aria-hidden="true">/</span> <span>{article.h1}</span>
      </nav>
      <header className="space-y-4">
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-bold tracking-tight text-slate-900 leading-[1.15]">
          {article.h1}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          {article.summary}
        </p>
        <p className="text-sm text-slate-500">
          By <span className="font-medium text-slate-700">QR Smart Hub Team</span>
          {' · '}Published{' '}
          <time dateTime="2026-12-28">December 28, 2026</time>
          {' · '}Updated <time dateTime="2026-12-28">December 28, 2026</time>
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-base text-slate-700 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Try it with the free tools
        </h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Create a static QR code in your browser, or scan an existing code
          with your camera or an uploaded image. Everything runs locally on
          your device.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            {...link('/')}
            className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
          >
            Open QR Code Generator
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            {...link('/scanner')}
            className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium text-blue-800 bg-white border border-blue-200 hover:border-blue-500 rounded-lg transition-colors"
          >
            Open QR Code Scanner
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-10">
        <AdSlot cookieConsent={cookieConsent} label="Advertisement" />
      </div>

      <section className="mt-12 space-y-4">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Related guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {related.map((guide) => (
            <a
              key={guide.slug}
              {...link(`/guides/${guide.slug}`)}
              className="group bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-5 transition-colors"
            >
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700">
                {guide.h1}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {guide.summary}
              </p>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
