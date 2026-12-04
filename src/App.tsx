import { AnimatePresence, motion } from 'motion/react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions, MobileBottomBar } from './components/MobileActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { DesignsPage } from './pages/DesignsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProcessPage } from './pages/ProcessPage';
import { DiasporaPage } from './pages/DiasporaPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { QuotePage } from './pages/QuotePage';
import { PrivacyPage } from './pages/PrivacyPage';

function ActivePage() {
  const { route } = useRouter();

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/designs':
        return <DesignsPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/process':
        return <ProcessPage />;
      case '/diaspora':
        return <DiasporaPage />;
      case '/resources':
        return <ResourcesPage />;
      case '/faq':
        return <FaqPage />;
      case '/contact':
        return <ContactPage />;
      case '/quote':
        return <QuotePage />;
      case '/privacy':
        return <PrivacyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={route}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        {renderPage()}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#18232D]">
        <Header />
        <ActivePage />
        <Footer />
        <FloatingActions />
        <MobileBottomBar />
      </div>
    </RouterProvider>
  );
}
