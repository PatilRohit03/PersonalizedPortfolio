export default function RightSidebar() {
  return (
    <div className="fixed right-8 bottom-0 hidden lg:flex flex-col items-center z-40">
      {/* Vertical Email Link */}
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=rohitkumarpatil04@gmail.com&su=Let's%20Connect&body=Hi%20Rohit,%20I%20came%20across%20your%20portfolio%20and%20wanted%20to%20reach%20out..."
        target="_blank"
        rel="noopener noreferrer"
        className="text-light-slate hover:text-green transition-all hover:-translate-y-1 duration-200 font-mono text-sm tracking-widest"
        style={{ writingMode: 'vertical-rl' }}
        aria-label="Email Rohit Kumar Patil"
      >
        rohitkumarpatil04@gmail.com
      </a>

      {/* Vertical Divider Line */}
      <div className="w-[1px] h-24 bg-light-slate mt-6" />
    </div>
  );
}
