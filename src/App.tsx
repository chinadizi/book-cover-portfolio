import { useState, useEffect } from 'react';

// -------------------- Icons --------------------
const IconArrowRight = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
);

const IconQuote = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="36" height="36" viewBox="0 0 24 24" fill="currentColor" opacity="0.3"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z"/></svg>
);

const IconStar = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
);

const IconMenu = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
);

const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);

const IconInstagram = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
);

const IconLinkedIn = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

const IconDribbble = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.29zm10.335 3.483c-.218.29-1.91 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/></svg>
);

// -------------------- Cover data --------------------
const coverData = [
  { id: '01', title: 'Neon Nights', author: 'R. A. Salvatore', genre: 'Sci-Fi', image: '/images/cover-01.jpg', year: '2024' },
  { id: '02', title: 'The Wandering Soul', author: 'Elena Ferrante', genre: 'Literary', image: '/images/cover-02.jpg', year: '2024' },
  { id: '03', title: 'Echoes of Thornfield', author: 'Sarah Waters', genre: 'Gothic', image: '/images/cover-03.jpg', year: '2024' },
  { id: '04', title: 'The Verdant Gate', author: 'N. K. Jemisin', genre: 'Fantasy', image: '/images/cover-04.jpg', year: '2023' },
  { id: '05', title: 'Shattered Glass', author: 'Gillian Flynn', genre: 'Thriller', image: '/images/cover-05.jpg', year: '2023' },
  { id: '06', title: 'Blossom & Bone', author: 'Ali Hazelwood', genre: 'Romance', image: '/images/cover-06.jpg', year: '2023' },
];

const genres = ['All', 'Sci-Fi', 'Literary', 'Gothic', 'Fantasy', 'Thriller', 'Romance'];

// -------------------- Navbar --------------------
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Work', 'About', 'Services', 'Contact'];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled || mobileOpen ? 'bg-[#08090a]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
            EM
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-tight">Elena Marchetti</div>
            <div className="text-[10px] text-white/40 tracking-widest uppercase">Book Cover Design</div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 text-sm bg-white text-black font-medium px-4 py-2 rounded-lg hover:bg-white/90 transition-colors"
          >
            Start a project
            <IconArrowRight />
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white/80 p-1"
          >
            <IconMenu />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#08090a]/95 backdrop-blur-xl">
          <div className="px-6 py-4 space-y-2">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-white text-black font-medium px-4 py-3 rounded-lg mt-4 text-sm"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

// -------------------- Hero --------------------
const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-24 px-6 overflow-hidden">
    {/* Background layers */}
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#08090a] via-[#08090a]/80 to-[#08090a]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-br from-indigo-600/25 via-violet-600/15 to-transparent blur-3xl rounded-b-full" />
      <div className="absolute top-32 left-1/4 w-[300px] h-[300px] bg-indigo-500/10 blur-3xl rounded-full" />
      <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-purple-500/10 blur-3xl rounded-full" />
      <div className="absolute inset-0 grid-bg opacity-40" />
    </div>

    <div className="relative max-w-6xl mx-auto w-full">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for new projects
            </div>
          </div>

          <h1 className="animate-fade-in-up-delay-1 text-5xl md:text-7xl lg:text-[72px] font-bold tracking-tight leading-[1.05] mb-6">
            <span className="bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent">
              Book covers that
            </span>
            <br />
            <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-purple-300 bg-clip-text text-transparent">
              tell stories
            </span>
          </h1>

          <p className="animate-fade-in-up-delay-2 text-lg md:text-xl text-white/50 max-w-lg leading-relaxed mb-10">
            I craft evocative, award-winning book covers for publishers and independent authors. Each design is a visual window into the world within the pages.
          </p>

          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-start gap-4 mb-12">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-white text-black font-medium px-6 py-3.5 rounded-lg hover:bg-white/90 transition-colors text-sm"
            >
              View portfolio
              <IconArrowRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white/5 text-white font-medium px-6 py-3.5 rounded-lg hover:bg-white/10 transition-colors text-sm border border-white/10"
            >
              Get in touch
            </a>
          </div>

          <div className="animate-fade-in-up-delay-4 flex items-center gap-6">
            <div className="flex -space-x-3">
              {['#8b5cf6', '#f472b6', '#06b6d4', '#facc15'].map((c, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[#08090a]"
                  style={{ background: c }}
                />
              ))}
            </div>
            <div className="text-sm text-white/60">
              <span className="text-white font-semibold">200+</span> books designed
            </div>
          </div>
        </div>

        <div className="hidden lg:flex justify-center animate-fade-in-up-delay-2">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl rounded-full" />
            <div className="relative grid grid-cols-2 gap-4">
              {[
                '/images/cover-01.jpg',
                '/images/cover-02.jpg',
                '/images/cover-03.jpg',
                '/images/cover-04.jpg',
              ].map((src, i) => (
                <div
                  key={i}
                  className={`w-40 h-60 rounded-xl overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 hover:scale-105 hover:border-indigo-500/40 ${
                    i === 0 ? 'mt-4' : i === 2 ? 'mt-4' : ''
                  } ${i === 1 ? '-mt-4' : ''}`}
                >
                  <img
                    src={src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// -------------------- Portfolio / Work --------------------
const Portfolio = () => {
  const [activeGenre, setActiveGenre] = useState('All');

  const filtered =
    activeGenre === 'All'
      ? coverData
      : coverData.filter((c) => c.genre === activeGenre);

  return (
    <section id="work" className="relative py-32 px-6 border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-indigo-500/5 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Selected works
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg">
            A curated collection of covers I've designed for authors and publishers worldwide.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-4 py-2 text-sm rounded-lg transition-all ${
                activeGenre === genre
                  ? 'bg-white text-black font-medium'
                  : 'text-white/60 hover:text-white hover:bg-white/5 border border-white/10'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cover) => (
            <a
              key={cover.id}
              href="#"
              className="group relative rounded-2xl overflow-hidden border border-white/5 bg-[#0b0c0d] hover:border-white/15 transition-all duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={cover.image}
                  alt={cover.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-medium">
                    {cover.genre}
                  </span>
                  <span className="text-[10px] text-white/30">&middot;</span>
                  <span className="text-[10px] text-white/30">{cover.year}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{cover.title}</h3>
                <p className="text-sm text-white/50">{cover.author}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white/5 text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm border border-white/10"
          >
            View all projects
            <IconArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

// -------------------- About --------------------
const About = () => (
  <section id="about" className="relative py-32 px-6 border-t border-white/5">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-violet-500/5 blur-3xl rounded-full" />
    </div>

    <div className="relative max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl rounded-full" />
          <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/5]">
            <img
              src="/images/about-portrait.jpg"
              alt="Elena Marchetti"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
            <div className="text-center">
              <div className="text-3xl font-bold">14</div>
              <div className="text-[10px] uppercase tracking-widest text-white/80">Years</div>
            </div>
          </div>
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">
            About
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
            Designing covers for<br />stories that matter
          </h2>

          <div className="space-y-5 text-white/60 leading-relaxed">
            <p>
              I'm Elena Marchetti — a book cover designer based in Milan with over fourteen years of experience
              crafting covers for bestselling authors and independent publishers across every genre.
            </p>
            <p>
              My approach blends timeless design principles with contemporary visual storytelling.
              Every cover I create is a careful balance of typography, imagery, and emotion — designed
              to stop a reader mid-scroll and invite them into a world.
            </p>
            <p>
              I've had the privilege of working with Penguin Random House, HarperCollins, Mondadori,
              and dozens of independent authors. My work has been recognized by the AIGA Book Cover
              Awards and featured in Communication Arts.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-white/5">
            {[
              { n: '200+', l: 'Book covers' },
              { n: '50+', l: 'Award noms' },
              { n: '98%', l: 'Client sat.' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-3xl font-bold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                  {s.n}
                </div>
                <div className="text-xs text-white/50 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// -------------------- Services --------------------
const services = [
  {
    title: 'Cover Design',
    desc: 'Complete front, back, and spine design with custom typography, imagery, and finishes tailored to your genre and audience.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="22"/></svg>
    ),
  },
  {
    title: 'Illustration',
    desc: 'Custom hand-drawn and digital illustrations — from detailed character art to atmospheric landscapes and abstract concepts.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
    ),
  },
  {
    title: 'Typography & Lettering',
    desc: 'Custom type design and hand-lettering that captures the voice of your book — from elegant serifs to bold modern display faces.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
    ),
  },
  {
    title: 'Series Design',
    desc: 'Cohesive visual identity for book series — consistent design language, typography systems, and stylistic unity across multiple volumes.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
    ),
  },
  {
    title: 'Ebook & Audiobook Art',
    desc: 'Optimized covers for digital formats including Kindle, Kobo, and Audible — with attention to thumbnail readability and branding.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="15"/></svg>
    ),
  },
  {
    title: 'Consulting & Art Direction',
    desc: 'Expert guidance on cover strategy, market positioning, visual identity, and collaborating with illustrators and photographers.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
    ),
  },
];

const Services = () => (
  <section id="services" className="relative py-32 px-6 border-t border-white/5">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-purple-500/5 blur-3xl rounded-full" />
    </div>

    <div className="relative max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">
          Services
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          What I do
        </h2>
        <p className="text-white/50 max-w-xl mx-auto text-lg">
          From concept to final file — every aspect of book cover creation, tailored to your vision.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
        {services.map((s, i) => (
          <div
            key={i}
            className="relative bg-[#0b0c0d] p-8 hover:bg-[#101113] transition-colors group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/80 mb-5 group-hover:border-indigo-500/30 group-hover:text-indigo-300 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-lg font-semibold mb-3 tracking-tight">{s.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// -------------------- Testimonials --------------------
const testimonials = [
  {
    quote: "Elena doesn't just design covers — she understands the soul of a story. Her cover for 'The Wandering Soul' captured exactly what I'd imagined but couldn't articulate. It's perfect.",
    name: 'Clara Andersen',
    role: 'Bestselling Author',
    rating: 5,
  },
  {
    quote: "Working with Elena was a revelation. She took our vague brief and returned a cover that stopped everyone in the office. It's become the benchmark for our entire fiction line.",
    name: 'Marcus Webb',
    role: 'Creative Director, HarperCollins',
    rating: 5,
  },
  {
    quote: "Three years later and I still stop to admire my cover every time I open my laptop. Elena's work is timeless — it looks as good as a thumbnail as it does on the shelf.",
    name: 'Priya Kapoor',
    role: 'Indie Author & Publisher',
    rating: 5,
  },
];

const Testimonials = () => (
  <section className="relative py-32 px-6 border-t border-white/5">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/5 blur-3xl rounded-full" />
    </div>

    <div className="relative max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-4 block">
          Testimonials
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Kind words
        </h2>
        <p className="text-white/50 max-w-xl mx-auto text-lg">
          What authors and publishers say about working together.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="relative rounded-2xl border border-white/5 bg-[#0b0c0d] p-8 hover:border-white/10 transition-colors"
          >
            <IconQuote className="text-indigo-400 mb-4" />
            <p className="text-sm text-white/70 leading-relaxed mb-8">&ldquo;{t.quote}&rdquo;</p>
            <div className="flex items-center gap-1 mb-4 text-amber-400">
              {[...Array(t.rating)].map((_, j) => (
                <IconStar key={j} />
              ))}
            </div>
            <div>
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-white/50">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// -------------------- Contact / CTA --------------------
const Contact = () => (
  <section id="contact" className="relative py-32 px-6 overflow-hidden">
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-[800px] h-[800px] bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-transparent blur-3xl rounded-full" />
    </div>
    <div className="absolute inset-0 grid-bg-sm opacity-20" />

    <div className="relative max-w-3xl mx-auto text-center">
      <span className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-6 block">
        Let's work together
      </span>
      <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
        Have a book that<br />needs a face?
      </h2>
      <p className="text-lg text-white/60 mb-10 max-w-lg mx-auto">
        Whether you're a publisher with a full catalog or an author with a dream project — I'd love to hear from you.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
        <a
          href="mailto:hello@elenamarchetti.com"
          className="inline-flex items-center gap-2 bg-white text-black font-medium px-6 py-3.5 rounded-lg hover:bg-white/90 transition-colors text-sm"
        >
          hello@elenamarchetti.com
          <IconArrowRight />
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-2 bg-white/5 text-white font-medium px-6 py-3.5 rounded-lg hover:bg-white/10 transition-colors text-sm border border-white/10"
        >
          Schedule a call
        </a>
      </div>

      <div className="grid grid-cols-3 gap-8 max-w-md mx-auto text-center">
        {[
          { label: 'Email', value: 'hello@' },
          { label: 'Location', value: 'Milan, IT' },
          { label: 'Response', value: '< 24 hrs' },
        ].map((item, i) => (
          <div key={i}>
            <div className="text-xs text-white/40 mb-1">{item.label}</div>
            <div className="text-sm font-medium text-white/90">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// -------------------- Footer --------------------
const Footer = () => (
  <footer className="relative border-t border-white/5 pt-16 pb-10 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              EM
            </div>
            <div>
              <div className="text-sm font-semibold">Elena Marchetti</div>
              <div className="text-[10px] text-white/40 tracking-widest uppercase">Book Cover Design</div>
            </div>
          </div>
          <p className="text-sm text-white/50 max-w-xs mb-6 leading-relaxed">
            Creating covers that capture stories. Based in Milan, working with authors and publishers worldwide.
          </p>
          <div className="flex gap-4 items-center text-white/50">
            <a href="#" className="hover:text-white transition-colors"><IconX /></a>
            <a href="#" className="hover:text-white transition-colors"><IconInstagram /></a>
            <a href="#" className="hover:text-white transition-colors"><IconLinkedIn /></a>
            <a href="#" className="hover:text-white transition-colors"><IconDribbble /></a>
          </div>
        </div>

        {[
          { title: 'Navigation', links: ['Work', 'About', 'Services', 'Contact'] },
          { title: 'Genres', links: ['Fiction', 'Non-fiction', 'Sci-Fi & Fantasy', 'Mystery & Thriller', 'Romance', 'Literary'] },
          { title: 'Resources', links: ['Process', 'FAQ', 'Testimonials', 'Portfolio PDF'] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
        <div className="text-xs text-white/40 mb-4 md:mb-0">
          &copy; 2025 Elena Marchetti. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="text-xs text-white/40 hover:text-white/80 transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-white/40 hover:text-white/80 transition-colors">Terms of Service</a>
          <a href="#" className="text-xs text-white/40 hover:text-white/80 transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

// -------------------- App --------------------
export default function App() {
  return (
    <div className="min-h-screen bg-[#08090a] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Portfolio />
      <About />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
