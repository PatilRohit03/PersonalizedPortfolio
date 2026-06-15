export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-20">
      <div className="animate-fade-in">
        <h1 className="font-mono text-green text-base sm:text-lg mb-6">
          Hi, my name is 
        </h1>
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-lightest-slate mb-4">
          Rohit Kumar Patil
        </h2>
        <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate mb-8">
          I build things for the web.
        </h3>
        <p className="max-w-xl text-lg text-slate leading-relaxed mb-12">
          I am an AI & web developer blending code and intelligence to build scalable, real-world solutions. 
          As a final-year CSE-AIML student at{' '}
          <a href="https://www.jainuniversity.ac.in/" target="_blank" rel="noopener noreferrer" className="text-green hover:underline">
            Jain University
          </a>
          , I am eager to bring my expertise in full-stack development and machine learning to the tech industry.
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-5 border border-green rounded text-green font-mono text-sm hover:bg-green/10 transition-all hover:-translate-y-1 hover:-translate-x-1"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
}
