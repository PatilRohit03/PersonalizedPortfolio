import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

export default function About() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="py-20 opacity-0">
      <h2 className="flex items-center text-3xl font-bold text-lightest-slate mb-12">
        <span className="font-mono text-green text-2xl mr-2">01.</span>
        About Me
        <div className="ml-4 h-[1px] flex-1 max-w-xs bg-lightest-navy" />
      </h2>

      <div className="grid md:grid-cols-3 gap-12 items-center">
        {/* ---- Text Section ---- */}
        <div className="md:col-span-2 space-y-4 text-lg text-slate leading-relaxed">
          <p>
            Hello! My name is <span className="text-green font-semibold">Rohit Kumar Patil</span> and I specialize in creating
            intelligent, data-driven applications that solve real-world problems. My
            journey into development began with a deep curiosity about artificial intelligence —
            which led me to pursue a degree in
            <span className="text-green"> Computer Science (AI & ML)</span> at Jain University.
          </p>
          <p>
            Now in my final year and ready to enter the industry, my recent work spans enterprise-grade RAG systems,
            multi-agent AI frameworks, and scalable full-stack web platforms. I am passionate about bridging the gap
            between advanced machine learning concepts and human-centered, accessible products.
          </p>
          <p>Here are a few technologies I’ve been working with recently:</p>

          <ul className="grid grid-cols-2 gap-2 mt-4 font-mono text-sm">
            {[
              'Python (Advanced)',
              'Django & FastAPI',
              'Streamlit & Flask',
              'LangChain, FAISS & RAG',
              'YOLOv8 & Computer Vision',
              'Gemini API & LLMs',
              'MongoDB & MySQL',
              'Docker & GitHub Actions',
            ].map((tech) => (
              <li key={tech} className="flex items-start">
                <span className="text-green mr-2">▹</span>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* ---- Image Section ---- */}
        <div className="relative group flex justify-center items-center">
          <motion.div
            className="relative z-10"
            whileHover={{ rotateY: 8, rotateX: -5, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            style={{ perspective: 1000 }}
          >
            <img
              src="/images/rohit.jpeg"
              alt="Rohit Kumar Patil"
              className="rounded-lg border-2 border-green shadow-lg grayscale contrast-100 hover:grayscale-0 hover:shadow-[0_0_25px_#64ffda] transition-all duration-300 ease-in-out object-cover w-64 h-80"
            />
          </motion.div>

          {/* Frame border */}
          <div className="absolute top-5 left-5 w-full h-full border-2 border-green rounded-lg -z-10 transition-all duration-300 group-hover:top-3 group-hover:left-3" />
        </div>
      </div>
    </section>
  );
}
