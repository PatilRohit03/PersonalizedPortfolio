import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si'; // ✅ correct import

export default function LeftSidebar() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/PatilRohit03', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/rohit-kumar-patil-45184228a/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/rikki_gouda.patil?igsh=bzhzanZnN3JtM3Jk', label: 'Instagram' },
    { icon: Twitter, href: 'https://x.com/RohitPatil31050', label: 'Twitter' },
    { icon: SiLeetcode, href: 'https://leetcode.com/u/foJ092El0B/', label: 'LeetCode' }, // ✅ fixed reference
  ];

  return (
    <div className="fixed left-8 bottom-0 hidden lg:flex flex-col items-center space-y-6 z-40">
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="text-light-slate hover:text-green hover:-translate-y-1 transition-all duration-200"
        >
          <social.icon size={20} />
        </a>
      ))}
      <div className="w-[1px] h-24 bg-light-slate" />
    </div>
  );
}
