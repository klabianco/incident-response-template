import Script from "next/script";
import "./globals.css";
import { INCIDENT, SITE } from "./data";
import { LangProvider } from "./i18n/context";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata = {
  title: `${INCIDENT.title} — Status`,
  description: `Archived snapshot of the ${INCIDENT.facility} ${INCIDENT.chemical.short} tank incident.`,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: SITE.shareTitle,
    description: SITE.shareText,
    url: SITE.url,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body>
        <LangProvider initialLocale="en">{children}</LangProvider>
      </body>
    </html>
  );
}
