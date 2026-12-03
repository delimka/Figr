import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LanguageRedirect, SiteLayout } from '@/components/layout/site-layout';
import { localePath, preferredLanguage } from '@/lib/routes';
import { AboutPage } from '@/routes/about';
import { ContactPage } from '@/routes/contact';
import { GalleryPage } from '@/routes/gallery';
import { HomePage } from '@/routes/home';
import { NotFoundPage } from '@/routes/not-found';
import { PrivacyPage } from '@/routes/privacy';
import { ProductPage, ProductsPage } from '@/routes/products';
import { ServicePage, ServicesPage } from '@/routes/services';

function RootRedirect() {
  return <Navigate to={localePath(preferredLanguage())} replace />;
}

export function App() {
  return (
    // Suspends only while a not-yet-loaded language is fetched after a language switch.
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:lang" element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServicePage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="*" element={<LanguageRedirect />} />
      </Routes>
    </Suspense>
  );
}
