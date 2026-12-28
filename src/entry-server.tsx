import { renderToString } from 'react-dom/server';
import App from './App';
import { PAGE_META, NOT_FOUND_META } from './config/siteConfig';

export interface PrerenderRoute {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const routes: PrerenderRoute[] = [
  ...Object.values(PAGE_META).map((meta) => ({
    path: meta.path,
    title: meta.title,
    description: meta.description,
  })),
  {
    path: NOT_FOUND_META.path,
    title: NOT_FOUND_META.title,
    description: NOT_FOUND_META.description,
    noindex: true,
  },
];

export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}
