import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 min-h-screen flex items-center justify-center opacity-0"
    >
      <div className="text-center max-w-2xl">
        {/* Section Heading */}
        <p className="font-mono text-green text-base mb-5">
          <span className="text-green">04.</span> What's Next?
        </p>

        <h2 className="text-5xl sm:text-6xl font-bold text-lightest-slate mb-5">
          Get In Touch
        </h2>

        {/* Description */}
        <p className="text-lg text-slate mb-12 leading-relaxed">
          I’m currently looking for exciting opportunities — my inbox is always open.
          Whether you want to discuss a project, collaboration, or just say hi,
          I’ll try my best to get back to you!
        </p>

        {/* Contact Button */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=rohitkumarpatil04@gmail.com&su=Let's%20Connect&body=Hi%20Rohit,%20I%20came%20across%20your%20portfolio%20and%20wanted%20to%20reach%20out..."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-5 border border-green rounded text-green font-mono text-sm hover:bg-green/10 transition-all hover:-translate-y-1 hover:-translate-x-1"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
