import { useLanguage } from '../../context/LanguageContext';

const GlobalVisionSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-24">
      <div className="container-shell relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow text-brand-400">
              {t.home.globalVision.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {t.home.globalVision.titlePrefix}{' '}
              <span className="text-brand-500">{t.home.globalVision.titleAccent}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {t.home.globalVision.description}
            </p>

            {/* Operational Attributes Row (No fabricated vanity metrics) */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {t.home.globalVision.highlights.map((item) => (
                <div key={item.label}>
                  <div className="text-xl font-extrabold text-brand-400 sm:text-2xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Global Network Map SVG */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-white/10 bg-navy-900/70 p-6 sm:p-8">
              <svg
                viewBox="0 0 800 400"
                className="h-auto w-full"
                role="img"
                aria-label="Global logistics route map centered on Shanghai, China"
              >
                <defs>
                  <radialGradient id="shanghaiGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F26522" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#F26522" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Stylized Dotted Continents */}
                <g fill="#264773" opacity="0.7">
                  {/* North America */}
                  <ellipse cx="165" cy="145" rx="85" ry="52" />
                  <ellipse cx="195" cy="205" rx="45" ry="30" />
                  {/* South America */}
                  <ellipse cx="245" cy="295" rx="44" ry="62" />
                  {/* Europe */}
                  <ellipse cx="420" cy="125" rx="58" ry="34" />
                  {/* Africa */}
                  <ellipse cx="435" cy="240" rx="56" ry="68" />
                  {/* Asia */}
                  <ellipse cx="580" cy="155" rx="115" ry="68" />
                  {/* Oceania */}
                  <ellipse cx="665" cy="305" rx="50" ry="32" />
                </g>

                {/* Subtle Grid Lines */}
                <g stroke="#1D3E6B" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.45">
                  <line x1="40" y1="200" x2="760" y2="200" />
                  <line x1="400" y1="30" x2="400" y2="370" />
                </g>

                {/* Trade Arcs from Shanghai (635, 175) */}
                <g fill="none" stroke="#F26522" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.85">
                  <path d="M635 175 Q410 40 165 145" />
                  <path d="M635 175 Q520 85 415 125" />
                  <path d="M635 175 Q535 215 450 220" />
                  <path d="M635 175 Q675 235 665 295" />
                  <path d="M635 175 Q440 315 250 285" />
                </g>

                {/* Destination Nodes */}
                {[
                  { x: 165, y: 145, label: 'North America' },
                  { x: 415, y: 125, label: 'Europe' },
                  { x: 450, y: 220, label: 'Middle East / Africa' },
                  { x: 665, y: 295, label: 'Oceania' },
                  { x: 250, y: 285, label: 'Latin America' },
                ].map((node) => (
                  <g key={node.label}>
                    <circle cx={node.x} cy={node.y} r="5" fill="#FF7D3B" />
                    <circle cx={node.x} cy={node.y} r="10" fill="#FF7D3B" opacity="0.22" />
                  </g>
                ))}

                {/* Shanghai Primary Hub */}
                <circle cx="635" cy="175" r="28" fill="url(#shanghaiGlow)" />
                <circle cx="635" cy="175" r="8" fill="#F26522" stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  x="635"
                  y="153"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="700"
                >
                  Shanghai Hub
                </text>
              </svg>

              <p className="mt-2 text-right font-accent text-2xl text-brand-400">
                {t.home.globalVision.scriptNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalVisionSection;
