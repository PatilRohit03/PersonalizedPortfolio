import { useEffect, useState } from 'react';

interface HeaderProps {
  scrollY: number;
}

export default function Header({ scrollY }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    if (scrollY < lastScrollY || scrollY < 100) {
      setIsVisible(true);
    } else if (scrollY > lastScrollY && scrollY > 100) {
      setIsVisible(false);
    }
    setLastScrollY(scrollY);
  }, [scrollY, lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-navy/90 backdrop-blur-sm transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-12 md:px-20 lg:px-24 py-6">
        <ul className="flex items-center justify-end space-x-8">
          {[
            { num: '01', text: 'About', id: 'about' },
            { num: '02', text: 'Experience', id: 'experience' },
            { num: '03', text: 'Projects', id: 'work' }, // ✅ Renamed
            { num: '04', text: 'Certifications', id: 'certifications' }, // ✅ Added
            { num: '05', text: 'Contact', id: 'contact' },
          ].map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className="font-mono text-sm text-light-slate hover:text-green transition-colors group"
              >
                <span className="text-green">{item.num}.</span> {item.text}
              </button>
            </li>
          ))}

          {/* ✅ Resume Button */}
          <li>
            <a
              href="https://drive.google.com/file/d/1iQalU_dMNM3uu2uZsw6XNJSTrN3dxPJN/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-4 py-2 border border-green rounded text-green font-mono text-sm hover:bg-green/10 transition-all hover:-translate-y-0.5 hover:-translate-x-0.5"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
