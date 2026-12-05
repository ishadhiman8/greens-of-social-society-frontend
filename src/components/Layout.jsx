import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SupportModal from './SupportModal';

export default function Layout({ children }) {
  const [supportOpen, setSupportOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#24352B]">
      {!isAdminRoute && (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#006B32] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
      )}
      {!isAdminRoute && <Navbar onOpenSupport={() => setSupportOpen(true)} />}
      <main id="main-content" key={pathname} className="flex-1 animate-fade-up">
        {children}
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && (
        <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
      )}
    </div>
  );
}
