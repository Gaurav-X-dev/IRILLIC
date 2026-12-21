import { Footer } from "@/components/layout/footer";
import Script from "next/script";
import { Header } from "@/components/layout/header";
import { SiteChrome } from "@/components/layout/site-chrome";
import { CopyGuard } from "@/components/shared/copy-guard";
import { SiteSupport } from "@/components/shared/qr-chat-actions";
import { isProductMatrixLink } from "@/config/navigation";
import { getPublishedEntry } from "@/services/cms.service";
import { applyGlobalContact, getBranding } from "@/lib/branding";
import { siteChromeContentSchema } from "@/validations/public-content.validation";
import { qrChatContentSchema } from "@/validations/qr-chat.validation";
import "@/app/site.css";
import "./support.css";

export const dynamic = "force-dynamic";

/**
 * The public website's shell.
 *
 * Header, footer and the Theme 1 stylesheet live here rather than in the root
 * layout, so the administration panel neither downloads the marketing styles
 * nor pays for the navigation query on every page it renders.
 */
export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [chromeEntry, branding, supportEntry] = await Promise.all([
    getPublishedEntry("page", "site-chrome"),
    getBranding(),
    getPublishedEntry("page", "qr-chat"),
  ]);
  if (!chromeEntry)
    throw new Error("Published global navigation content is missing.");
  const chrome = siteChromeContentSchema.parse(chromeEntry.content);
  const support = qrChatContentSchema.safeParse(supportEntry?.content);
  const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const googleAnalytics = analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId);
  const keepLink = (link: { href: string }) => !isProductMatrixLink(link);
  const withoutMatrixLinks = <Link extends { href: string }>(column: {
    title: string;
    links: Link[];
  }) => ({ ...column, links: column.links.filter(keepLink) });

  return (
    <SiteChrome
      header={
        <Header
          branding={branding}
          megaMenu={chrome.megaMenu
            .filter((tab) => keepLink(tab.cta))
            .map(({ columns: [first, second], ...tab }) => ({
              ...tab,
              columns: [withoutMatrixLinks(first), withoutMatrixLinks(second)],
            }))}
          megaDownloads={chrome.megaDownloads.filter(({ label }) =>
            /brochure|instructions[ -]+for[ -]+use|\bifu\b/i.test(label),
          )}
          searchChips={chrome.searchChips}
          searchIndex={chrome.searchIndex.filter(keepLink)}
        />
      }
      footer={
        <Footer
          branding={branding}
          footerColumns={chrome.footerColumns.map(withoutMatrixLinks)}
          legalLinks={chrome.legalLinks}
          contact={applyGlobalContact(chrome.contact, branding)}
        />
      }
    >
      {googleAnalytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="irillic-google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(analyticsId)});`}
          </Script>
        </>
      )}
      <CopyGuard />
      <SiteSupport options={support.data} logo={branding.logo}>
        {children}
      </SiteSupport>
    </SiteChrome>
  );
}
