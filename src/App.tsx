import { useState, useEffect } from 'react';
import Header from './components/Header';
import Introduction from './components/Introduction';
import Profile from './components/Profile';
import WorkHistory from './components/WorkHistory';
import Work from './components/Projects';
import Certifications from './components/Certifications'; // ✅ Added
import Contact from './components/Contact';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import MouseSpotlight from './components/MouseSpotlight';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-navy text-slate relative overflow-x-hidden">
      <MouseSpotlight />
      <Header scrollY={scrollY} />
      <LeftSidebar />
      <RightSidebar />

      <main className="max-w-6xl mx-auto px-6 sm:px-12 md:px-20 lg:px-24">
        <Introduction />
        <Profile />
        <WorkHistory />
        <Work />
        <Certifications /> {/* ✅ Added here before Contact */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
