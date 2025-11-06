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
    title: 'Smart Health Connect',
    description:
      'A 24-hour hackathon full-stack healthcare platform integrating AI, mapping, and pharmacy services. Built with FastAPI, Flask, Next.js, and MongoDB Atlas, featuring an AI symptom chatbot (Gemini API), OCR-based prescription scanning, hospital locator, and real-time medicine price comparison.',
    tech: ['FastAPI', 'Next.js', 'Flask', 'MongoDB', 'Gemini API', 'OCR'],
    github: 'https://github.com/PatilRohit03/smart-health',
    image:
      'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'Breathe Smart',
    description:
      'A full-stack hackathon project for real-time air quality monitoring and citizen–government engagement. Built using Python (Flask) and React (Vite) with MySQL for data storage. Features include role-based authentication, AQI dashboard, and rewards system with CI/CD via GitHub Actions.',
    tech: ['Flask', 'React', 'Vite', 'MySQL', 'GitHub Actions'],
    github: 'https://github.com/PatilRohit03/breathresmart-aiml-part',
    image:
      'https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'Real-Time Object Detection using YOLOv4',
    description:
      'An object detection system using YOLOv4 and OpenCV capable of recognizing over 80 object classes in real time. Focused on performance optimization and model integration for live video inference.',
    tech: ['YOLOv4', 'OpenCV', 'Python', 'TensorFlow'],
    github: 'https://github.com/PatilRohit03/Object-Detection-YOLOv4',
    image:
      'https://images.pexels.com/photos/1181352/pexels-photo-1181352.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'AI-Powered Movie Recommendation Bot',
    description:
      'A conversational AI system built with Streamlit and TMDB API for personalized movie recommendations. Uses fuzzy matching and NLP to enhance user interaction and recommendation accuracy.',
    tech: ['Python', 'Streamlit', 'TMDB API', 'FuzzyWuzzy'],
    github: 'https://github.com/PatilRohit03/Movie-Recommendation-Bot',
    image:
      'https://images.pexels.com/photos/7991372/pexels-photo-7991372.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    title: 'Dog & Human Emotion Detection Systems',
    description:
      'Developed real-time emotion recognition systems using CNNs and OpenCV — Dog emotion via YOLOv4 + CNN and Human emotion via Haar Cascade + CNN. Enables emotion-based response and visual analytics.',
    tech: ['CNN', 'OpenCV', 'YOLOv4', 'Python', 'TensorFlow'],
    github: 'https://github.com/PatilRohit03/dog_emotions',
    image:
      'https://images.pexels.com/photos/4587997/pexels-photo-4587997.jpeg?auto=compress&cs=tinysrgb&w=600',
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
            className={`relative grid md:grid-cols-12 gap-4 items-center group ${
              index % 2 === 0 ? '' : 'md:direction-rtl'
            }`}
          >
            <div className="md:col-span-7 relative z-10">
              <div className="block relative overflow-hidden rounded">
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto rounded mix-blend-multiply grayscale contrast-100 transition-all duration-300 group-hover:mix-blend-normal group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-green/30 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
                </div>
              </div>
            </div>

            <div
              className={`md:col-span-5 md:row-start-1 ${
                index % 2 === 0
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
                className={`flex flex-wrap gap-3 font-mono text-sm text-slate mb-4 ${
                  index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                }`}
              >
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div
                className={`flex gap-4 ${
                  index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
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
