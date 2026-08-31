import React from 'react';
import { Reveal } from '../components/Reveal';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const AboutPage: React.FC = () => {
  const { theme } = useTheme();
  const bgImage = theme === 'light' ? "url('/bg7-light.jpg')" : "url('/bg7.jpg')";
  return (
    <div
      className="min-h-screen relative overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: theme === 'light' ? '#f8fafc' : '#050d1a' }}
    >
      {/* Background */}
      <div className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none" style={{ backgroundImage: bgImage }} />
      <div className="fixed inset-0 bg-gradient-to-b from-[#f8fafc] via-[#f8fafc]/80 to-[#f8fafc] dark:from-[#050d1a] dark:via-[#050d1a]/80 dark:to-[#050d1a] pointer-events-none" />
      {/* Ambient glows */}
      <div className="pointer-events-none fixed top-0 right-0 w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-[160px]" />
      <div className="pointer-events-none fixed bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/8 rounded-full blur-[140px]" />

      <div className="relative z-10 pt-[110px] pb-24">

        {/* ── Hero Header ───────────────────────── */}
        <section className="relative py-20 text-center overflow-hidden">
          <div className="container mx-auto px-4 max-w-5xl">
            <Reveal direction="up" width="100%">
              <p className="text-xs tracking-[0.35em] uppercase font-bold text-cyan-400 mb-5">
                BVRIT ACM Student Chapter
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#0f172a] dark:text-white tracking-tight mb-6 leading-[1.05]">
                About Our{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Chapter
                </span>
              </h1>
              <p className="text-blue-200/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Advancing Computing as a Science &amp; Profession — connecting students to a global network of innovators and researchers.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Stats Bar ─────────────────────────── */}
        <section className="py-10">
          <div className="container mx-auto px-4 max-w-4xl">
            <Reveal direction="up" delay={100} width="100%">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: '2026', label: 'Founded' },
                  { value: '08 Apr', label: 'Inauguration' },
                  { value: '100+', label: 'Members' },
                  { value: 'ACM', label: 'Globally Recognised' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-center hover:border-cyan-400/30 transition-colors duration-300"
                  >
                    <div className="text-3xl font-extrabold text-[#0f172a] dark:text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-blue-300/70 uppercase tracking-wider font-semibold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Introduction ──────────────────────── */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <Reveal direction="right" width="100%">
                <div>
                  <span className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3 block">Introduction</span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] dark:text-white mb-6 leading-tight">
                    Who We Are
                  </h2>
                  <p className="text-blue-100/75 text-base md:text-lg leading-relaxed mb-5">
                    The BVRIT ACM Student Chapter is a student-led technical community established under the Department of CSE (Artificial Intelligence &amp; Machine Learning) at B V Raju Institute of Technology, Narsapur.
                  </p>
                  <p className="text-blue-100/75 text-base md:text-lg leading-relaxed">
                    The chapter aims to provide students with opportunities to learn, collaborate, innovate, and grow professionally through technical events, workshops, hackathons, speaker sessions, and community-driven activities.
                  </p>
                </div>
              </Reveal>
              <Reveal direction="left" delay={150} width="100%">
                <div className="relative rounded-[2rem] overflow-hidden border border-blue-500/20 bg-gradient-to-br from-blue-900/40 to-cyan-900/20 backdrop-blur-md p-8 shadow-2xl">
                  <div className="absolute -top-8 -right-8 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
                  <p className="text-cyan-400 text-5xl font-black leading-none mb-4">"</p>
                  <p className="text-[#0f172a] dark:text-white text-xl font-semibold leading-relaxed italic mb-4">
                    The chapter was officially inaugurated on 08 April 2026, marking the beginning of an exciting journey for students interested in computing and emerging technologies.
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/50 to-transparent" />
                    <span className="text-cyan-400/70 text-xs font-bold uppercase tracking-widest">BVRIT ACM 2026</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Mission & Vision ──────────────────── */}
<section className="py-16">
  <div className="container mx-auto px-4 max-w-5xl">
    <Reveal direction="up" width="100%">
      <div className="text-center mb-12">
        <span className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3 block">
          Our Foundation
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] dark:text-white">
          Mission &amp; Vision
        </h2>
      </div>
    </Reveal>

    <div className="flex flex-col md:flex-row justify-center items-center gap-8">

      {/* Mission */}
      <Reveal direction="right" delay={100} >
          <div className="relative w-64 h-[280px] rounded-[1.5rem] bg-gradient-to-br from-indigo-900/50 to-blue-900/30 border border-indigo-500/20 backdrop-blur-md p-5 shadow-xl hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/20 flex items-center justify-center mb-5">
            <svg
              className="w-5 h-5 text-indigo-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-[#0f172a] dark:text-white mb-3">
            Mission
          </h3>

          <p className="text-blue-100/75 leading-relaxed text-xs">
            To create a collaborative learning environment that promotes
            technical excellence, innovation, leadership, and professional
            growth among students.
          </p>
        </div>
      </Reveal>

      {/* Vision */}
      <Reveal direction="left" delay={200}>
          <div className="relative w-64 h-[280px] rounded-[1.5rem] bg-gradient-to-br from-cyan-900/50 to-blue-900/30 border border-cyan-500/20 backdrop-blur-md p-5 shadow-xl hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/20 flex items-center justify-center mb-5">
            <svg
              className="w-5 h-5 text-cyan-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-[#0f172a] dark:text-white mb-3">
            Vision
          </h3>

          <p className="text-blue-100/75 leading-relaxed text-xs">
            To build an active student community that inspires innovation,
            encourages knowledge sharing, and prepares students to become
            future technology leaders through continuous learning and industry
            engagement.
          </p>
        </div>
      </Reveal>

    </div>
  </div>
</section>

        {/* ── Objectives ────────────────────────── */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <Reveal direction="up" width="100%">
              <div className="text-center mb-12">
                <span className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3 block">What We Do</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] dark:text-white">Our Objectives</h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />,
                  title: 'Promote Awareness',
                  desc: 'CS, AI, ML, and emerging technologies'
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
                  title: 'Events & Competitions',
                  desc: 'Workshops, hackathons, coding contests, and seminars'
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
                  title: 'Industry Connections',
                  desc: 'Connect with professionals and researchers'
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />,
                  title: 'Leadership & Innovation',
                  desc: 'Encourage teamwork, leadership, and creativity'
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
                  title: 'Research & Open Source',
                  desc: 'Support contributions and professional development'
                },
                {
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
                  title: 'Global ACM Network',
                  desc: 'Connect with the worldwide ACM community'
                },
              ].map((obj, i) => (
                <Reveal key={i} direction="up" delay={80 * i} width="100%">
                  <div className="flex gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-cyan-400/30 hover:-translate-y-1 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        {obj.icon}
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-[#0f172a] dark:text-white font-bold text-sm mb-1">{obj.title}</h4>
                      <p className="text-blue-200/60 text-sm leading-relaxed">{obj.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── ACM × BVRIT Partnership ───────────── */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <Reveal direction="up" width="100%">
              <div className="text-center mb-12">
                <span className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3 block">Partnership</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] dark:text-white">ACM × BVRIT</h2>
              </div>
            </Reveal>
            <div className="space-y-6">
              {[
                {
                  title: 'About ACM',
                  text: 'The Association for Computing Machinery (ACM) is the world\'s largest educational and scientific computing society. ACM supports computing professionals and students by providing access to technical resources, conferences, publications, professional networking, and career development opportunities.'
                },
                {
                  title: 'The Collaboration',
                  text: 'The BVRIT ACM Student Chapter was established to bring ACM\'s global opportunities to students on campus. Through this collaboration, students can participate in workshops, hackathons, research discussions, speaker sessions, and leadership activities while connecting with ACM\'s international community.'
                },
                {
                  title: 'Long-Term Impact',
                  text: 'The chapter aims to become a vibrant student community that promotes innovation, technical excellence, leadership, research, and collaboration. It seeks to prepare students for successful careers by providing practical exposure, industry interaction, and continuous learning opportunities.'
                }
              ].map((item, i) => (
                <Reveal key={i} direction="up" delay={100 * i} width="100%">
                  <div className="flex gap-6 bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-blue-400/30 transition-colors duration-300">
                    <div className="w-1 rounded-full bg-gradient-to-b from-cyan-400 to-blue-600 flex-shrink-0 self-stretch" />
                    <div>
                      <h3 className="text-xl font-bold text-[#0f172a] dark:text-white mb-3">{item.title}</h3>
                      <p className="text-blue-100/70 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Benefits Grid ─────────────────────── */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <Reveal direction="up" width="100%">
              <div className="text-center mb-12">
                <span className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3 block">Why Join?</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] dark:text-white">Benefits for Students</h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                'Workshops by industry experts',
                'Technical competitions',
                'Hackathons',
                'Industry networking',
                'Leadership opportunities',
                'Professional development',
                'Research exposure',
                'Career guidance',
                'Recognition & certificates',
                'Global ACM chapter collaboration',
              ].map((benefit, i) => (
                <Reveal key={i} direction="up" delay={50 * i} width="100%">
                  <div className="flex items-start gap-2 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-cyan-400/30 hover:-translate-y-1 transition-all duration-300">
                    <svg className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-blue-100/80 text-sm leading-snug">{benefit}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Strip ─────────────────────────── */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <Reveal direction="up" width="100%">
              <p className="text-blue-200/70 text-lg mb-8">Want to explore more or get involved?</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#050d1a] font-bold py-3.5 px-8 rounded-full shadow-lg shadow-cyan-500/30 hover:-translate-y-1 transition-all duration-300"
                >
                  Meet the Team
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-cyan-400/60 text-[#0f172a] dark:text-white font-bold py-3.5 px-8 rounded-full hover:bg-white/5 hover:-translate-y-1 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPage;
