import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  organization: string;
  date: string;
  link: string;
}

const certifications: Certification[] = [
  {
    title: 'Brain-Computer Interface',
    organization: 'Pantech.ai',
    date: 'Aug 2025 – Present',
    link: 'https://my-certificates.com/certificates/68944a40a828fdf90eac99ef',
  },
  {
    title: 'Generative AI Specialization',
    organization: 'Coursera',
    date: '2025',
    link: 'https://www.coursera.org/account/accomplishments/specialization/W7I22YQUJXRF',
  },
];

export default function Certifications() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="certifications" ref={ref} className="py-20 opacity-0">
      <h2 className="flex items-center text-3xl font-bold text-lightest-slate mb-12">
        <span className="font-mono text-green text-2xl mr-2">04.</span>
        Certifications
        <div className="ml-4 h-[1px] flex-1 max-w-xs bg-lightest-navy" />
      </h2>

      <div className="space-y-8">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="bg-light-navy p-6 rounded-lg shadow-lg hover:bg-light-navy/60 transition-all"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold text-lightest-slate flex items-center gap-2">
                🎓 {cert.title}
              </h3>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:text-lightest-slate transition-colors"
                aria-label="View Certificate"
              >
                <ExternalLink size={18} />
              </a>
            </div>
            <p className="text-slate text-sm">
              {cert.organization} <span className="text-green">|</span> {cert.date}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
