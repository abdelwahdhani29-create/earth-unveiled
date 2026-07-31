export const AMAZON_AFFILIATE_LINK = 'https://www.amazon.com/Miracle-Gro-Water-Soluble-Purpose-Plant/dp/B0GRLDWPWC?pd_rd_w=148YH&content-id=amzn1.sym.781fe6e1-9487-4a74-b81e-5a879e5ec273%3Aamzn1.symc.c3d5766d-b606-46b8-ab07-1d9d1da0638a&pf_rd_p=781fe6e1-9487-4a74-b81e-5a879e5ec273&pf_rd_r=4T4WMMNVG233DMDPDXPW&pd_rd_wg=4bZhN&pd_rd_r=07650359-68f8-46e5-9b75-42307feb1a94&pd_rd_i=B0GRLDWPWC&th=1&linkCode=ll2&tag=miraclegrow-20&linkId=80a068b283c69f5c9567bc0d42970de8&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
  }
}

export function trackAmazonClick(ctaLocation: string): void {
  const eventData = {
    event: 'amazon_affiliate_click',
    product_name: 'Miracle-Gro Water Soluble All Purpose Plant Food (1.5 lbs, Pack of 6)',
    cta_location: ctaLocation,
    affiliate_url: AMAZON_AFFILIATE_LINK,
    timestamp: new Date().toISOString(),
  };

  // 1. Push to window.dataLayer if GA4 is loaded
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(eventData);

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'amazon_affiliate_click', {
        event_category: 'Affiliate',
        event_label: ctaLocation,
        value: 1,
      });
    }
  }

  // 2. Console log for dev debugging
  console.log('📈 Analytics Event Fired: amazon_affiliate_click', eventData);
}

export function handleAmazonRedirect(ctaLocation: string, notifyUser?: (location: string) => void): void {
  trackAmazonClick(ctaLocation);

  if (notifyUser) {
    notifyUser(ctaLocation);
  }

  // Open Amazon link in a new tab safely
  setTimeout(() => {
    window.open(AMAZON_AFFILIATE_LINK, '_blank', 'noopener,noreferrer');
  }, 150);
}
