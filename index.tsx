import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import ProductShowcase from './components/ProductShowcase';
import ConsultationCTA from './components/ConsultationCTA';
import Footer from './components/Footer';

interface TemplateProps {
  tenant: {
    businessName: string;
    subdomain: string;
    settings?: {
      primaryColor?: string;
      secondaryColor?: string;
      accentColor?: string;
      fontFamily?: string;
      logoPath?: string | null;
      heroImagePath?: string | null;
      pageContent?: {
        homeHeroTitle?: string;
        homeHeroSubtitle?: string;
        aboutTitle?: string;
        aboutDescription?: string;
      };
    };
  };
  consultationUrl: string;
  productsUrl: string;
  contactUrl: string;
}

export default function GTACannabisTemplate({ tenant, consultationUrl, productsUrl, contactUrl }: TemplateProps) {
  const settings = tenant.settings || {};
  const pageContent = settings.pageContent || {};

  return (
    <div className="gta-template overflow-x-hidden">
      <Hero
        businessName={tenant.businessName}
        title={pageContent.homeHeroTitle}
        subtitle={pageContent.homeHeroSubtitle}
        heroImagePath={settings.heroImagePath}
        logoPath={settings.logoPath}
        consultationUrl={consultationUrl}
      />
      
      <About
        title={pageContent.aboutTitle}
        description={pageContent.aboutDescription}
      />
      
      <Features />
      
      <ProductShowcase
        businessName={tenant.businessName}
        productsUrl={productsUrl}
      />
      
      <ConsultationCTA
        businessName={tenant.businessName}
        consultationUrl={consultationUrl}
      />
      
      <Footer
        businessName={tenant.businessName}
        consultationUrl={consultationUrl}
        productsUrl={productsUrl}
        contactUrl={contactUrl}
      />
    </div>
  );
}
