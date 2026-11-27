import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PricingPage } from './pages/PricingPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export function App() {
  const [currentRoute, setCurrentRoute] = useState('home');
  const [theme, setTheme] = useState('dark');

  // Initialize theme from system or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('royce_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('royce_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Render active page view
  const renderPage = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage setRoute={setCurrentRoute} />;
      case 'about':
        return <AboutPage setRoute={setCurrentRoute} />;
      case 'services':
        return <ServicesPage setRoute={setCurrentRoute} />;
      case 'portfolio':
        return <PortfolioPage setRoute={setCurrentRoute} />;
      case 'pricing':
        return <PricingPage setRoute={setCurrentRoute} />;
      case 'testimonials':
        return <TestimonialsPage setRoute={setCurrentRoute} />;
      case 'blog':
        return <BlogPage setRoute={setCurrentRoute} />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage setRoute={setCurrentRoute} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas-light dark:bg-canvas-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        currentRoute={currentRoute}
        setRoute={setCurrentRoute}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer setRoute={setCurrentRoute} />
    </div>
  );
}

export default App;
