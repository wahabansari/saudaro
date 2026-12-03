import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
import { NavigationProvider } from '@/components/nav/NavigationProvider';
import { fetchNavigation } from '@/lib/catalog/api';
import { SaudaroProvider } from '@/providers/SaudaroProvider';
import { ViewTransitions } from '@/providers/ViewTransitions';
import { ArtifactBehaviors } from '@/providers/ArtifactBehaviors';
import { RouteProgressBar } from '@/providers/RouteProgressBar';
import { Toaster } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: { default: 'SAUDARO', template: '%s · SAUDARO' },
  description: 'B2B import and export marketplace.',
  icons: { icon: '/brand/saudaro-favicon.svg', apple: '/brand/saudaro-app-icon.svg' },
};

// The bundle declares the font with @font-face; this preloads the same hashed asset.
const interUrl = new URL('../styles/fonts/InterVariable.woff2', import.meta.url).href;

/** Header menus come from the catalog API. When the backend is down the site still renders, without menus. */
async function loadNavigation() {
  try {
    return await fetchNavigation();
  } catch {
    return null;
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const navigation = await loadNavigation();
  return (
    <html lang="en" data-theme="light">
      <head>
        <link rel="preload" href={interUrl} as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <SaudaroProvider>
          <ViewTransitions />
          <ArtifactBehaviors />
          <RouteProgressBar />
          <NavigationProvider initial={navigation}>{children}</NavigationProvider>
          <Toaster />
        </SaudaroProvider>
      </body>
    </html>
  );
}
