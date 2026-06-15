import { Github } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  image: string;
}

const projects: Project[] = [
  {
    title: 'Smart Road & Civic System',
    description:
      'An advanced, enterprise-grade civic administration platform engineered as a Collaborative Multi-Agent AI Framework to manage the entire lifecycle of a road hazard—from crowd-sourced detection to automatic government escalation.',
    tech: ['YOLOv8', 'Gemini AI', 'Python', 'Computer Vision'],
    github: 'https://github.com/PatilRohit03/SmartRoad-and-civic-system',
    image:
      'images/smart-road.png',
  },
  {
    title: 'Secure Enterprise Knowledge Assistant',
    description:
      'An AI-powered enterprise knowledge retrieval platform that enables secure querying across PDFs, CSVs, JSON logs, and structured enterprise datasets using Retrieval-Augmented Generation (RAG).',
    tech: ['Python', 'FastAPI', 'Streamlit', 'FAISS', 'RAG'],
    github: 'https://github.com/PatilRohit03/Secure-Enterprise-Knowledge-Assistant',
    image:
      'images/secure-enterprise.png',
  },
  {
    title: 'Store Intelligence System',
    description:
      'An end-to-end retail analytics platform that converts raw CCTV footage into structured behavioral events and real-time store intelligence, tracking visitors and computing dwell times.',
    tech: ['Python', 'Computer Vision', 'Data Analytics'],
    github: 'https://github.com/PatilRohit03/customer-is-god',
    image:
      'images/store-intelligence.png',
  },
  {
    title: 'Jan Suvidha Portal',
    description:
      'A Django-based web application to help rural citizens easily discover government welfare schemes they are eligible for. It features a conversational, AI-driven questionnaire using Google Gemini.',
    tech: ['Django', 'Python', 'MongoDB', 'Gemini AI'],
    github: 'https://github.com/PatilRohit03/jan-suvidha-portal',
    image:
      'images/jan-suvidha.png',
  },
];

export default function Projects() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="work" ref={ref} className="py-20 opacity-0">
      <h2 className="flex items-center text-3xl font-bold text-lightest-slate mb-16">
        <span className="font-mono text-green text-2xl mr-2">03.</span>
        Projects
        <div className="ml-4 h-[1px] flex-1 max-w-xs bg-lightest-navy" />
      </h2>

      <div className="space-y-24">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className={`relative grid md:grid-cols-12 gap-4 items-center group ${index % 2 === 0 ? '' : 'md:direction-rtl'
              }`}
          >
            <div className="md:col-span-7 relative z-10">
              <div className="block relative overflow-hidden rounded">
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-video object-cover rounded mix-blend-multiply grayscale contrast-100 transition-all duration-300 group-hover:mix-blend-normal group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-green/30 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
                </div>
              </div>
            </div>

            <div
              className={`md:col-span-5 md:row-start-1 ${index % 2 === 0
                ? 'md:col-start-7 md:text-right'
                : 'md:col-start-1 md:text-left'
                }`}
            >
              <p className="font-mono text-green text-sm mb-2">
                Featured Project
              </p>
              <h3 className="text-2xl font-bold text-lightest-slate mb-4 hover:text-green transition-colors">
                {project.title}
              </h3>

              <div className="bg-light-navy p-6 rounded shadow-lg mb-4 relative z-20">
                <p className="text-light-slate">{project.description}</p>
              </div>

              <ul
                className={`flex flex-wrap gap-3 font-mono text-sm text-slate mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                  }`}
              >
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div
                className={`flex gap-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                  }`}
              >
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-slate hover:text-green transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
