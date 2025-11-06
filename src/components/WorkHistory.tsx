import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface Job {
  company: string;
  title: string;
  date: string;
  description: string[];
}

const jobs: Job[] = [
  {
    company: 'Pantech.ai',
    title: 'AI/ML Intern',
    date: 'June 2025 – September 2025',
    description: [
      'Developed AI/ML applications optimized for real-time performance in computer vision workflows, achieving a 60% faster processing speed.',
      'Integrated complex AI models into interactive interfaces ensuring seamless real-time inference and latency reduction.',
    ],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState(0);
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="experience" ref={ref} className="py-20 opacity-0">
      <h2 className="flex items-center text-3xl font-bold text-lightest-slate mb-12">
        <span className="font-mono text-green text-2xl mr-2">02.</span>
        Where I've Worked
        <div className="ml-4 h-[1px] flex-1 max-w-xs bg-lightest-navy" />
      </h2>

      <div className="flex flex-col sm:flex-row gap-8">
        {/* Tabs */}
        <div className="flex sm:flex-col overflow-x-auto sm:overflow-visible border-b-2 sm:border-b-0 sm:border-l-2 border-lightest-navy">
          {jobs.map((job, index) => (
            <button
              key={job.company}
              onClick={() => setActiveTab(index)}
              className={`px-5 py-3 text-left font-mono text-sm whitespace-nowrap sm:whitespace-normal transition-all ${
                activeTab === index
                  ? 'text-green bg-light-navy/50 border-b-2 sm:border-b-0 sm:border-l-2 border-green'
                  : 'text-slate hover:text-green hover:bg-light-navy/30'
              }`}
            >
              {job.company}
            </button>
          ))}
        </div>

        {/* Job Description */}
        <div className="flex-1 min-h-[300px]">
          <h3 className="text-2xl font-bold text-lightest-slate">
            {jobs[activeTab].title}{' '}
            <span className="text-green">@ {jobs[activeTab].company}</span>
          </h3>
          <p className="font-mono text-sm text-slate mt-2 mb-6">
            {jobs[activeTab].date}
          </p>
          <ul className="space-y-4">
            {jobs[activeTab].description.map((item, index) => (
              <li key={index} className="flex items-start text-lg text-slate">
                <span className="text-green mr-4 mt-1">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
