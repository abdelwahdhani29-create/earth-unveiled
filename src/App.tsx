import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickBenefits } from './components/QuickBenefits';
import { WhyGardenersConsiderIt } from './components/WhyGardenersConsiderIt';
import { CustomerFeedback } from './components/CustomerFeedback';
import { PlantCategories } from './components/PlantCategories';
import { ProductHighlight } from './components/ProductHighlight';
import { HowToUse } from './components/HowToUse';
import { WhoIsItFor } from './components/WhoIsItFor';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { AffiliateDisclosure } from './components/AffiliateDisclosure';
import { Footer } from './components/Footer';
import { StickyMobileCta } from './components/StickyMobileCta';
import { LegalModals } from './components/LegalModals';
import { TrackingToast } from './components/TrackingToast';
import { LegalModalType } from './types';

export default function App() {
  const [activeModal, setActiveModal] = useState<LegalModalType['type']>(null);
  const [toastLocation, setToastLocation] = useState<string | null>(null);

  const handleNotifyUser = (location: string) => {
    setToastLocation(location);
    setTimeout(() => {
      setToastLocation(null);
    }, 4500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1A1A1A] antialiased selection:bg-emerald-600 selection:text-white">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Responsive Header Navigation */}
      <Navbar onNotify={handleNotifyUser} />

      {/* Main Page Content */}
      <main className="grow">
        {/* 3. Hero Section (Sleek Dark Theme with NPK 24-8-16 & 6 Pack specs) */}
        <Hero onNotify={handleNotifyUser} />

        {/* 4. Quick Factual Benefits */}
        <QuickBenefits />

        {/* 5. Customer Feedback Dashboard (96% effectiveness, 500+ reviews, 13-ft sunflower quote) */}
        <CustomerFeedback onNotify={handleNotifyUser} />

        {/* 6. Why Gardeners Consider It */}
        <WhyGardenersConsiderIt />

        {/* 7. Plant Categories */}
        <PlantCategories onNotify={handleNotifyUser} />

        {/* 8. NPK Formula & Product Specifications Highlight */}
        <ProductHighlight onNotify={handleNotifyUser} />

        {/* 9. Official Outdoor & Indoor Dosage Application Guide */}
        <HowToUse />

        {/* 10. Who Is It For (Good For vs Not Ideal For) */}
        <WhoIsItFor />

        {/* 11. Accordion FAQ Section */}
        <FaqSection onNotify={handleNotifyUser} />

        {/* 12. Final High-Converting CTA Banner */}
        <FinalCta onNotify={handleNotifyUser} />

        {/* 13. Amazon Affiliate Disclosure */}
        <AffiliateDisclosure />
      </main>

      {/* 14. Comprehensive Footer */}
      <Footer onOpenModal={(type) => setActiveModal(type)} />

      {/* 15. Sticky Mobile CTA Bar (< md screens) */}
      <StickyMobileCta onNotify={handleNotifyUser} />

      {/* 16. Legal Modals Dialogs */}
      <LegalModals activeModal={activeModal} onClose={() => setActiveModal(null)} />

      {/* 17. Tracking Event Toast Notification */}
      <TrackingToast location={toastLocation} onDismiss={() => setToastLocation(null)} />
    </div>
  );
}
