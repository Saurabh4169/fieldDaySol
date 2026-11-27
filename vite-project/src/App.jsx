import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import SplashScreen from './components/SplashScreen';
import AiChatbot from './components/AiChatbot';
import BookConsultationModal from './components/BookConsultationModal';
import ServiceDetailModal from './components/ServiceDetailModal';
import TeamBioModal from './components/TeamBioModal';
import HealthQuizModal from './components/HealthQuizModal';
import FutureProductModal from './components/FutureProductModal';
import GlobalSearchModal from './components/GlobalSearchModal';
import NotificationCenterModal from './components/NotificationCenterModal';
import ToastNotification from './components/ToastNotification';

// Screens
import HomeScreen from './screens/HomeScreen';
import ServicesScreen from './screens/ServicesScreen';
import SolutionsScreen from './screens/SolutionsScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import ResourcesScreen from './screens/ResourcesScreen';
import TeamScreen from './screens/TeamScreen';
import FutureProductsScreen from './screens/FutureProductsScreen';
import TestimonialsScreen from './screens/TestimonialsScreen';
import ProfileScreen from './screens/ProfileScreen';
import ContactScreen from './screens/ContactScreen';
import NotificationsScreen from './screens/NotificationsScreen';

function MainApp() {
  const { currentScreen, showOnboarding, darkMode } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'services':
        return <ServicesScreen />;
      case 'solutions':
        return <SolutionsScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'resources':
        return <ResourcesScreen />;
      case 'team':
        return <TeamScreen />;
      case 'future-products':
        return <FutureProductsScreen />;
      case 'testimonials':
        return <TestimonialsScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'contact':
        return <ContactScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    /* Outer Desktop Canvas (Deep Dark luxury mesh background like SolarDepot reference) */
    <div className="min-h-screen w-full bg-[#080d1a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,76,140,0.25),rgba(20,48,122,0.15),rgba(8,13,26,1))] flex items-center justify-center p-0 sm:p-4 lg:p-6 select-none font-sans antialiased overflow-hidden">
      
      {/* 
        SMARTPHONE HARDWARE CHASSIS WRAPPER:
        - On desktop: Centered realistic mobile phone chassis (~420px max-width, ~890px height, 48px corner radius, metallic bezel, dark outer shadow).
        - On mobile devices: 100% full screen fixed inset-0 (100dvh) so bottom toggle bar is permanently pinned/sticky.
      */}
      <div className={`fixed inset-0 sm:relative w-full h-[100dvh] max-h-[100dvh] sm:h-[90vh] sm:max-h-[890px] sm:min-h-[760px] sm:max-w-[420px] bg-[#F7F5FA] dark:bg-[#0f172a] sm:rounded-[48px] sm:border-[10px] sm:border-[#1a2333] shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_50px_rgba(139,76,140,0.25)] sm:ring-1 sm:ring-white/10 flex flex-col overflow-hidden text-slate-800 dark:text-slate-100 transition-colors duration-200 ${darkMode ? 'dark' : ''}`}>
        
        {/* Mobile Top Header (Logo, Search, Bell, Avatar) */}
        <Header />

        {/* Inner Scrollable Mobile Screen Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pt-2 pb-6 relative scrollbar-none">
          <main>
            {renderScreen()}
          </main>
        </div>

        {/* Floating AI Assistant Chatbot (inside phone frame) */}
        <AiChatbot />

        {/* Bottom Tab Navigation Dock - Guaranteed Sticky at Screen Bottom */}
        <div className="shrink-0 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md border-t border-purple-100 dark:border-slate-800/80 z-30">
          <BottomNav />
          {/* Home indicator bar (only on desktop mockup chassis) */}
          <div className="hidden sm:block w-28 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto my-1" />
        </div>

        {/* Modals & Sheets (Positioned absolute INSIDE the phone screen) */}
        <BookConsultationModal />
        <ServiceDetailModal />
        <TeamBioModal />
        <HealthQuizModal />
        <FutureProductModal />
        <GlobalSearchModal />
        <ToastNotification />

      </div>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
