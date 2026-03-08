// Footer — minimal branded footer with tagline and links

export const Footer = () => {
  return (
    <footer className="relative bg-innovo-slate border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo + tagline */}
        <div className="flex items-center gap-4">
          <div className="w-6 h-6 border border-innovo-aqua/50 flex items-center justify-center flex-none">
            <div className="w-2.5 h-2.5 bg-innovo-aqua" />
          </div>
          <div>
            <p className="font-poppins font-semibold text-white text-sm tracking-wide">
              INNOVO
            </p>
            <p className="font-poppins font-light text-innovo-grey/60 text-xs tracking-wide mt-0.5">
              A better built tomorrow
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="flex items-center gap-6">
          {['People', 'Technology', 'Sustainability'].map((p, i) => (
            <span
              key={p}
              className="font-poppins font-light text-innovo-grey/50 text-xs tracking-widest uppercase"
            >
              {p}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <p className="font-poppins font-light text-innovo-grey/40 text-xs tracking-wide">
          © {new Date().getFullYear()} Innovo Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
