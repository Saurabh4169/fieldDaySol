import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { SERVICES_COMPANIES } from '../data/mockData';

const AppContext = createContext();

export const PERSONAS = {
  company: {
    name: "Sarah Lin",
    title: "VP of Digital Operations",
    organization: "InnovateTech Global",
    type: "Company Executive",
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
    pmwStatus: "Enterprise Partner Member",
    memberSince: "2023"
  },
  college: {
    name: "Dr. James Henderson",
    title: "Dean of Career & Vocational Education",
    organization: "Bay Area Community College District",
    type: "College Partner",
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&auto=format&fit=crop&q=80",
    pmwStatus: "Academic Alliance Member",
    memberSince: "2021"
  },
  student: {
    name: "Maya Patel",
    title: "Project Coordinator Intern",
    organization: "Foothill-DeAnza OTI Cohort",
    type: "Student Intern",
    badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    pmwStatus: "Student Associate",
    memberSince: "2026"
  },
  member: {
    name: "David Vance",
    title: "Senior Program Manager, PMP",
    organization: "Independent Consultant",
    type: "PMW Member",
    badgeColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    pmwStatus: "Certified Fellow (PMW-F)",
    memberSince: "2018"
  }
};

export function AppProvider({ children }) {
  // Navigation
  const [currentScreen, setCurrentScreen] = useState('home');
  const [servicesTab, setServicesTab] = useState('companies'); // 'companies' | 'colleges'
  const [resourcesTab, setResourcesTab] = useState('community'); // 'community' | 'wsc' | 'internships'
  
  // Theme & layout (Clean Light Theme default per brand guidelines)
  const [darkMode, setDarkMode] = useState(false);
  const [deviceFrameMode, setDeviceFrameMode] = useState(false); // Mobile frame vs full width
  
  // Onboarding
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('fds_onboarded') === 'true';
  });
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return localStorage.getItem('fds_onboarded') !== 'true';
  });

  // Modals & Drawers
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState({ serviceId: null, consultantId: null });
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);
  const [isHealthQuizOpen, setIsHealthQuizOpen] = useState(false);
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
  const [notifyProduct, setNotifyProduct] = useState(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isWscTicketOpen, setIsWscTicketOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  // User State
  const [activePersonaKey, setActivePersonaKey] = useState('company');
  const userPersona = PERSONAS[activePersonaKey];
  const [profileTab, setProfileTab] = useState('account');

  // Bookings state
  const [userBookings, setUserBookings] = useState([
    {
      id: "b-001",
      serviceName: "PMO Value & Readiness Evaluation",
      consultant: "Jacky Hood",
      date: "Dec 02, 2026",
      time: "10:30 AM PST",
      status: "Confirmed",
      zoomLink: "https://zoom.us/j/fieldday-demo"
    }
  ]);

  // Saved Services State (Pre-populated with 2 popular services)
  const [savedServices, setSavedServices] = useState([
    SERVICES_COMPANIES[0], // Full & Part-Time PMs with Backup
    SERVICES_COMPANIES[2]  // Turnaround of Struggling Projects
  ]);

  const toggleSaveService = (service) => {
    setSavedServices(prev => {
      const exists = prev.some(s => s.id === service.id);
      if (exists) {
        showToast(`Removed "${service.title}" from saved services`);
        return prev.filter(s => s.id !== service.id);
      } else {
        triggerConfetti();
        showToast(`Saved "${service.title}" to your list!`);
        return [...prev, service];
      }
    });
  };

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: "notif-1",
      title: "Project Milestone Approved",
      message: "RightWave PMO W06 report has been signed off by Jacky Hood.",
      time: "10m ago",
      read: false,
      type: "project"
    },
    {
      id: "notif-2",
      title: "Upcoming PMW Webinar",
      message: "Judith Bragg hosts 'The 4-Month PM Window' tomorrow at 11 AM PST.",
      time: "2h ago",
      read: false,
      type: "event"
    },
    {
      id: "notif-3",
      title: "New Internship Applicant",
      message: "Foothill student applied for Project Coordinator Job-Share.",
      time: "Yesterday",
      read: true,
      type: "internship"
    }
  ]);

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#8B4C8C', '#1E5A9C', '#14307A', '#a855f7']
      });
    } catch {
      // fallback
    }
  };

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('fds_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('fds_dark_mode', 'false');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true);
    setShowOnboarding(false);
    localStorage.setItem('fds_onboarded', 'true');
  };

  const restartOnboarding = () => {
    setShowOnboarding(true);
  };

  const openBooking = (serviceId = null, consultantId = null) => {
    setBookingContext({ serviceId, consultantId });
    setIsBookingOpen(true);
  };

  const addBooking = (newBooking) => {
    setUserBookings(prev => [newBooking, ...prev]);
    triggerConfetti();
    showToast(`Consultation successfully booked for ${newBooking.date}!`);
    // Add notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: "Consultation Scheduled",
        message: `Booked: ${newBooking.serviceName} with ${newBooking.consultant}`,
        time: "Just now",
        read: false,
        type: "booking"
      },
      ...prev
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        servicesTab,
        setServicesTab,
        resourcesTab,
        setResourcesTab,
        darkMode,
        toggleDarkMode,
        deviceFrameMode,
        setDeviceFrameMode,
        showOnboarding,
        setShowOnboarding,
        completeOnboarding,
        restartOnboarding,
        isSearchOpen,
        setIsSearchOpen,
        isBookingOpen,
        setIsBookingOpen,
        bookingContext,
        openBooking,
        addBooking,
        selectedService,
        setSelectedService,
        selectedTeamMember,
        setSelectedTeamMember,
        isHealthQuizOpen,
        setIsHealthQuizOpen,
        isNotifyModalOpen,
        setIsNotifyModalOpen,
        notifyProduct,
        setNotifyProduct,
        isNotificationsOpen,
        setIsNotificationsOpen,
        isWscTicketOpen,
        setIsWscTicketOpen,
        isAiOpen,
        setIsAiOpen,
        savedServices,
        toggleSaveService,
        profileTab,
        setProfileTab,
        activePersonaKey,
        setActivePersonaKey,
        userPersona,
        userBookings,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        toast,
        showToast,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
