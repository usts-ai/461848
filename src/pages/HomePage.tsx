import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ChatGPTFeature from '../components/ChatGPTFeature';
import ProgressTracking from '../components/ProgressTracking';
import NotificationsFeature from '../components/NotificationsFeature';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <ChatGPTFeature />
        <ProgressTracking />
        <NotificationsFeature />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
