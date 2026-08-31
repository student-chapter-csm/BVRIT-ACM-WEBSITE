
import React from 'react';
import { motion } from 'framer-motion';

import { Link } from 'react-router-dom';
import { ArrowRightIcon, BookOpenIcon, CalendarIcon, UsersIcon, PhotographIcon, MailIcon, WhatsAppIcon, LinkedInIcon, InstagramIcon } from '../components/icons';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';
import heroBg from '../Assets/hero_bg.jpg';
import heroBgLight from '../Assets/hero_bg-light.jpg';
import missionImg from '../Assets/MISSION.png';
import visionImg from '../Assets/VISION.png';
import { useTheme } from '../context/ThemeContext';

import { EventGallery3D } from '../components/EventGallery3D';
import { Card, CardHeader, CardBody, CardFooter, Button } from '@heroui/react';

interface HighlightCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkText?: string;
}

const HighlightCard: React.FC<HighlightCardProps> = ({ icon, title, description, link, linkText }) => {
  const isExternal = link.startsWith('http');

  return (
    <Card
      isPressable
      {...(isExternal
        ? { as: "a", href: link, target: "_blank", rel: "noopener noreferrer" }
        : { as: Link, to: link } as any)}
      className="h-full border border-white/20 bg-slate-50 hover:bg-white transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)] group flex flex-col justify-between rounded-[24px] overflow-hidden text-left shadow-lg"
      shadow="none"
    >
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <CardHeader className="flex flex-col items-start gap-4 px-6 pt-8 pb-3 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-md">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">{title}</h3>
      </CardHeader>

      <CardBody className="px-6 py-2 flex-grow relative z-10">
        <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
          {description}
        </p>
      </CardBody>

      <CardFooter className="px-6 pb-8 pt-4 relative z-10">
        <span className="font-bold text-blue-600 flex items-center gap-2 group-hover:gap-3 transition-all duration-300 text-sm">
          {linkText || 'Learn More'}
          <ArrowRightIcon className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </span>
      </CardFooter>
    </Card>
  );
};
const studentBenefits = [
  { label: "Workshops by industry experts", img: "/Workshops by Industry Experts.png" },
  { label: "Technical competitions", img: "/Technical Competitions.png" },
  { label: "Hackathons", img: "/Hackathons.png" },
  { label: "Industry networking", img: "/Industry Networking.png" },
  { label: "Leadership opportunities", img: "/Leadership Opportunities.png" },
  { label: "Professional development", img: "/Professional Development.png" },
  { label: "Research exposure", img: "/Research Exposure.png" },
  { label: "Career guidance", img: "/Career Guidance.png" },
  { label: "Recognition and certificates", img: "/Recognition and Certificates.png" },
  { label: "Collaboration with ACM student chapters", img: "/Collaboration with ACM Student Chapters.png" }
];

const HomePage: React.FC = () => {
  const { theme } = useTheme();
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [selectedFeature, setSelectedFeature] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    const subject = encodeURIComponent("Contact Form Submission - BVRIT ACM");
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=studentchaptercsm@bvrit.ac.in&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');

    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className="bg-[#f8fafc] dark:bg-[#050d1a] overflow-x-hidden min-h-screen text-[#0f172a] dark:text-white transition-colors duration-300">

      {/* ── Hero Section ─────────────────────── Image Background */}
      <section
        className="min-h-[100vh] flex items-center overflow-hidden relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${theme === 'light' ? heroBgLight : heroBg})` }}
      >
        <div className="absolute inset-0 bg-white/40 dark:bg-[#050d1a]/50 z-[1] pointer-events-none" />
        {/* Overlay gradient for section blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-[#f8fafc] dark:from-[#050d1a]/40 dark:via-transparent dark:to-[#050d1a] z-[3] pointer-events-none" />

        <div className="w-full relative z-10 px-6 lg:px-16 py-28 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen lg:min-h-0 lg:py-32">

            {/* Left Content */}
            <div className="z-10 order-2 lg:order-1 text-center lg:text-left">
              <Reveal direction="right" delay={200}>
                <span className="inline-block text-cyan-400 font-bold tracking-wider uppercase text-lg mb-4">
                  Empowering Innovation. Inspiring Excellence.
                </span>
              </Reveal>

              <Reveal direction="right" delay={300}>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0f172a] dark:text-white leading-[1.1] mb-6 tracking-tight flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2">
                  <img
                    src="/bvrit_logo1.png"
                    alt="BVRIT Logo"
                    className="h-[1.1em] w-auto object-contain inline-block drop-shadow-[0_0_12px_rgba(96,165,250,0.6)] brightness-[1.2] select-none"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <span>ACM</span>
                  <span className="w-full">Student Chapter.</span>
                </h1>
              </Reveal>

              <Reveal direction="right" delay={400}>
                <p className="text-lg sm:text-xl text-blue-700 dark:text-blue-700 dark:text-blue-200 mb-8 font-medium max-w-2xl mx-auto lg:mx-0">
                  Advancing Computing as a Science &amp; Profession.
                </p>
              </Reveal>

              <Reveal direction="right" delay={500}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start">
                  <Link
                    to="/about"
                    className="inline-flex items-center bg-blue-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-blue-600/30 hover:bg-blue-500 hover:shadow-blue-500/40 transform hover:-translate-y-1 transition-all duration-300 group"
                  >
                    About Us
                    <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Content — Slideshow Box */}
            <div className="order-1 lg:order-2 flex items-center justify-center">
              <Reveal direction="left" delay={400} width="100%">
                <div className="w-full h-[340px] sm:h-[420px] lg:h-[500px] rounded-[32px] overflow-hidden shadow-[0_30px_80px_rgba(59,130,246,0.30)] border border-blue-500/20 relative group">

                  {/* Slide 1: College Photo */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out bg-slate-900 ${currentSlide === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                  >
                    <img
                      src="/bvrit_college_photo.jpeg"
                      alt="BVRIT College Campus"
                      className="w-full h-full object-cover object-right transition-transform duration-1000 group-hover:scale-[1.04]"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                    />
                    <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                    <div className="absolute inset-0 bg-slate-900/20"></div>
                  </div>

                  {/* Slide 2: BVRIT Full Logo */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out bg-slate-900 ${currentSlide === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                  >
                    <img
                      src="/bvrit_college_full_logo.webp"
                      alt="BVRIT Full Logo"
                      className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.04]"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                    />
                    <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                    <div className="absolute inset-0 bg-slate-900/20"></div>
                  </div>

                  {/* Slide indicator dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {[0, 1].map((i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === i ? 'bg-white w-5' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>

                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* ── ACM × BVRIT Partnership Section ──────────────── */}
      <section
        className="relative py-24 lg:py-32 overflow-hidden bg-[#f8fafc] dark:bg-[#050d1a]"
      >
        {/* Background Image with elegant blend */}
        <div className="absolute inset-0 bg-[url('/bg7-light.jpg')] dark:bg-[url('/bg7.jpg')] bg-cover bg-center bg-no-repeat opacity-40 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] dark:from-[#050d1a] dark:via-transparent dark:to-[#050d1a] pointer-events-none z-0"></div>

        <div className="container relative z-10 mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Graphic/Visual - Collab2 Image */}
            <Reveal direction="right" delay={200} className="relative w-full flex items-center justify-center lg:justify-start">
              <div className="relative w-full max-w-[280px] sm:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl group">
                {/* Glowing backdrop card */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-cyan-400/20 to-purple-600/30 rounded-[3.5rem] blur-[40px] group-hover:blur-[60px] opacity-70 group-hover:opacity-100 transition-all duration-1000"></div>

                {/* Curved Edge Image Placeholder */}
                <div className="relative z-10 w-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl transform group-hover:-translate-y-4 transition-transform duration-1000 bg-white/5 p-4 backdrop-blur-md">
                  <div className="rounded-[2.5rem] overflow-hidden w-full h-full relative bg-white dark:bg-[#0a192f]">
                    <img
                      src="/collab2.png"
                      alt="ACM x BVRIT Partnership"
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                    />
                    <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Content */}
            <Reveal direction="left" className="flex flex-col justify-center">

              <div className="space-y-6 text-lg sm:text-xl text-blue-50/90 leading-relaxed font-light backdrop-blur-xl bg-gradient-to-br from-white/10 to-black/20 p-8 sm:p-10 rounded-[2.5rem] border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 bg-white/5 rounded-[2.5rem] pointer-events-none"></div>
                <p className="relative z-10">
                  <strong className="text-[#0f172a] dark:text-white font-bold tracking-wide">The Association for Computing Machinery (ACM)</strong> is the world's largest educational and scientific computing society. It unites educators, researchers, and professionals to inspire dialogue, share resources, and address the field's core challenges.
                </p>
                <div className="relative z-10 h-px w-24 bg-gradient-to-r from-blue-400/50 to-transparent my-6"></div>
                <p className="relative z-10">
                  Through this powerful global partnership, the <strong className="text-cyan-300 font-bold tracking-wide">BVRIT ACM Student Chapter</strong> brings world-class opportunities directly to our campus. We bridge the gap between academic learning and industry standards, empowering students to innovate and excel on a global stage.
                </p>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ── About Us & Features Section ─────────── bg11.png (network mesh) */}
      <section
        className="relative min-h-screen flex items-center py-24 overflow-hidden section-fade-overlay"
        style={{ backgroundImage: `url(${theme === 'light' ? '/bg11-light.png' : '/bg11.png'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="bg-scrim" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] dark:from-[#050d1a] dark:via-transparent dark:to-[#050d1a] z-[3] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="w-full flex justify-center flex-col items-center">
            <Reveal direction="up" width="100%">
              <div className="text-center max-w-3xl mx-auto mb-6">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] dark:text-white tracking-tight">
                  About{' '}
                  <span className="text-cyan-400 relative inline-block">
                    Us
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-cyan-400 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5 L 100 8 Q 50 13 0 8 Z" fill="currentColor" />
                    </svg>
                  </span>
                </h2>
              </div>
            </Reveal>

            <Reveal direction="up" delay={200} width="100%">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <p className="text-lg text-blue-700/90 dark:text-blue-100/80 leading-relaxed font-light">
                  The BVRIT ACM Student Chapter is a student-led technical community established under the Department of CSE (Artificial Intelligence & Machine Learning) at B V Raju Institute of Technology, Narsapur. The chapter aims to provide students with opportunities to learn, collaborate, innovate, and grow professionally through technical events, workshops, hackathons, speaker sessions, and community-driven activities.
                </p>
              </div>
            </Reveal>

            {/* Mission & Vision Cards */}
            <Reveal direction="up" delay={250} width="100%">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-16 text-left px-4">

                {/* Mission Card */}
                <div className="group [perspective:1500px] w-full h-[340px]">
                  <div className="relative w-full h-full transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                    {/* Front: Image */}
                    <div className="absolute inset-0 [backface-visibility:hidden] rounded-[2rem] overflow-hidden shadow-2xl shadow-indigo-900/40 border border-indigo-500/20 bg-white dark:bg-[#050d1a]">
                      <img src={visionImg} alt="Mission" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" draggable={false} onContextMenu={(e) => e.preventDefault()} />
                      <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                    </div>

                    {/* Back: Content */}
                    <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[2rem] p-6 md:p-8 bg-white/90 dark:bg-[#050d1a]/70 backdrop-blur-xl border border-indigo-500/30 flex flex-col justify-center shadow-[0_0_40px_rgba(79,70,229,0.15)]">
                      {/* Glowing orb behind icon */}
                      <div className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-500/20 rounded-full blur-3xl"></div>

                      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                        <svg className="w-10 h-10 text-indigo-400/40 mb-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                        <p className="text-indigo-100/90 leading-relaxed font-medium text-base md:text-lg italic px-2">
                          "To create a collaborative learning environment that promotes <span className="text-indigo-300 font-bold">technical excellence, innovation, leadership,</span> and professional growth among students."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vision Card */}
                <div className="group [perspective:1500px] w-full h-[340px]">
                  <div className="relative w-full h-full transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateY(-180deg)]">

                    {/* Front: Image */}
                    <div className="absolute inset-0 [backface-visibility:hidden] rounded-[2rem] overflow-hidden shadow-2xl shadow-teal-900/40 border border-teal-500/20 bg-white dark:bg-[#050d1a]">
                      <img src={missionImg} alt="Vision" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" draggable={false} onContextMenu={(e) => e.preventDefault()} />
                      <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                    </div>

                    {/* Back: Content */}
                    <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(-180deg)] rounded-[2rem] p-6 md:p-8 bg-white/90 dark:bg-[#050d1a]/70 backdrop-blur-xl border border-teal-500/30 flex flex-col justify-center shadow-[0_0_40px_rgba(20,184,166,0.15)]">
                      {/* Glowing orb behind icon */}
                      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-teal-500/20 rounded-full blur-3xl"></div>

                      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
                        <svg className="w-10 h-10 text-teal-400/40 mb-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                        <p className="text-teal-100/90 leading-relaxed font-medium text-base md:text-lg italic px-2">
                          "To build an active student community that inspires innovation, encourages knowledge sharing, and prepares students to become <span className="text-teal-300 font-bold">future technology leaders</span> through continuous learning and industry engagement."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Reveal direction="up" delay={100} className="h-full">
              <HighlightCard
                icon={
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                }
                title="Innovation Labs"
                description="Engage in immersive hackathons, hands-on workshops, and cutting-edge tech sessions."
                link="/events"
                linkText="View Events"
              />
            </Reveal>
            <Reveal direction="up" delay={300} className="h-full">
              <HighlightCard
                icon={
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                }
                title="Core Team"
                description="Connect with our visionary student leaders, mentors, and the driving force of ACM."
                link="/team"
                linkText="Meet the Team"
              />
            </Reveal>
            <Reveal direction="up" delay={500} className="h-full">
              <HighlightCard
                icon={
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
                title="Visual Diary"
                description="Relive our best moments through an aesthetic gallery of past achievements."
                link="/gallery"
                linkText="Explore Gallery"
              />
            </Reveal>
            <Reveal direction="up" delay={700} className="h-full">
              <HighlightCard
                icon={
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                }
                title="ACM Global"
                description="Unlock access to the world's largest educational computing society."
                link="https://www.acm.org/"
                linkText="Read About Us"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── What We Do Section ──────────────────── bg2.png split */}
      <section className="relative overflow-hidden min-h-[60vh] flex">

        {/* Full-bleed left image half */}
        <div className="hidden lg:block lg:w-1/2 absolute left-0 top-0 bottom-0 z-0">
          {studentBenefits.map((item, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${selectedFeature === idx ? 'opacity-100' : 'opacity-0'}`}
            >
              <img src={item.img} alt={item.label} className="w-full h-full object-cover" draggable={false} onContextMenu={(e) => e.preventDefault()} />
              <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
              {/* Right-side gradient to blend into bg2 section */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#071224]/80"></div>
              <div className="absolute bottom-0 left-0 right-0 px-8 py-6 bg-gradient-to-t from-[#071224]/90 to-transparent z-30">
                <span className="text-[#0f172a] dark:text-white font-bold text-2xl">{item.label}</span>
              </div>
            </div>
          ))}
          {/* Top/bottom blending */}
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#f8fafc] dark:from-[#050d1a] to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#f8fafc] dark:from-[#050d1a] to-transparent z-10 pointer-events-none" />
        </div>

        {/* Right half — bg2.png with content */}
        <div
          className="w-full lg:w-1/2 lg:ml-auto relative z-10 flex items-center py-12 section-fade-overlay"
          style={{ backgroundImage: `url(${theme === 'light' ? '/bg2-light.png' : '/bg2.png'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-white/75 dark:bg-[#050d1a]/70 z-0" />
          {/* Left edge blend for desktop */}
          <div className="hidden lg:block absolute left-0 inset-y-0 w-32 bg-gradient-to-r from-[#f8fafc] dark:from-[#071224] to-transparent z-[2] pointer-events-none" />

          <div className="w-full px-8 lg:px-16 relative z-10">

            {/* Mobile image */}
            <div className="block lg:hidden w-full h-[260px] rounded-[24px] overflow-hidden mb-8 relative border border-blue-500/20">
              {studentBenefits.map((item, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ${selectedFeature === idx ? 'opacity-100' : 'opacity-0'}`}
                >
                  <img src={item.img} alt={item.label} className="w-full h-full object-cover" draggable={false} onContextMenu={(e) => e.preventDefault()} />
                  <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                </div>
              ))}
            </div>

            <Reveal direction="left" width="100%">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0f172a] dark:text-white mb-4 tracking-tight leading-snug">
                Benefits <span className="text-cyan-400">for Students</span>
              </h2>
            </Reveal>

            <Reveal direction="left" delay={200} width="100%">
              <div className="space-y-3 mb-8">
                <p className="text-blue-700/90 dark:text-blue-100/80 text-lg leading-relaxed">
                  Join the BVRIT ACM Student Chapter to unlock unparalleled opportunities for growth, learning, and professional success.
                </p>
              </div>
            </Reveal>

            {/* Interactive Feature Items */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              onMouseLeave={() => setSelectedFeature(0)}
            >
              {studentBenefits.map((item, index) => (
                <Reveal key={item.label} direction="up" delay={100 + (index * 40)} width="100%">
                  <button
                    onMouseEnter={() => setSelectedFeature(index)}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 border ${selectedFeature === index
                      ? 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/30'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-blue-500/40'
                      }`}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${selectedFeature === index ? 'bg-white/20 text-[#0f172a] dark:text-white' : 'bg-blue-500/20 text-blue-400'
                      }`}>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className={`font-semibold text-[14px] leading-tight transition-colors duration-300 ${selectedFeature === index ? 'text-[#0f172a] dark:text-white' : 'text-blue-700 dark:text-blue-100'}`}>
                      {item.label}
                    </p>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ── Event Highlights Section ──────────────── */}
      <section
        className="relative pt-24 pb-12 overflow-hidden"
        style={{ backgroundImage: "url('/bg_highlights.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-white/75 dark:bg-[#040a15]/70 pointer-events-none z-0"></div>
        {/* Blending overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] dark:from-[#050d1a] dark:via-transparent dark:to-[#050d1a] pointer-events-none z-[1]"></div>

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <Reveal direction="up" width="100%">
            <div className="text-center max-w-2xl mx-auto mb-0">
              <span className="text-cyan-400 font-bold tracking-wider uppercase text-sm mb-3 block">
                Moments that Matter
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] dark:text-white tracking-tight">
                Event <span className="text-cyan-400">Highlights</span>
              </h2>
              <p className="text-blue-700/90 dark:text-blue-100/70 mt-4 leading-relaxed font-light text-base md:text-lg whitespace-nowrap">
                Take a glance at our past workshops, coding contests, and community interactions.
              </p>
            </div>
          </Reveal>
        </div>

        <EventGallery3D />


        {/* CTA Buttons below marquee */}
        <div className="container mx-auto px-6 max-w-7xl relative z-10 mt-2">
          <Reveal direction="up" delay={200} width="100%">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-8 rounded-full shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 transform hover:-translate-y-1 transition-all duration-300 group"
              >
                <CalendarIcon className="w-5 h-5" />
                Upcoming Events
                <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-cyan-400/60 text-[#0f172a] dark:text-white hover:text-cyan-300 font-bold py-3.5 px-8 rounded-full backdrop-blur-md bg-white/5 hover:bg-white/10 transform hover:-translate-y-1 transition-all duration-300 group"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Explore Gallery
                <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Chapter Leadership Section ──────────────── */}
      <section className="relative pt-12 pb-12 lg:pb-16 overflow-hidden bg-[#f8fafc] dark:bg-[#050d1a]">
        {/* Background texture */}
        <div className="absolute inset-0 bg-[url('/bg1-light.jpg')] dark:bg-[url('/bg1.webp')] bg-cover bg-center opacity-40 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] dark:from-[#050d1a] dark:via-transparent dark:to-[#050d1a] pointer-events-none z-[1]"></div>

        <div className="container mx-auto px-6 relative z-10 max-w-5xl">
          {/* Section Header */}
          <Reveal direction="up" width="100%">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-cyan-400 font-bold tracking-wider uppercase text-sm mb-3 block">
                Guided by Faculty · Run by Students
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] dark:text-white tracking-tight">
                Chapter <span className="text-cyan-400">Leadership</span>
              </h2>
            </div>
          </Reveal>

          {/* Two Leadership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto mb-12">

            {/* Card 1 — Faculty Coordinator */}
            <Reveal direction="right" delay={200} width="100%">
              <div className="flex flex-col items-center group mt-4">
                {/* Quote Box */}
                <div className="relative bg-[#e2e8f0] rounded-xl px-10 py-12 w-full mb-16 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2">
                  {/* Decorative Quotes */}
                  <div className="absolute top-4 left-6 text-gray-400/60 text-8xl font-serif leading-none select-none pointer-events-none">"</div>
                  <div className="absolute bottom-2 right-6 text-gray-400/60 text-8xl font-serif leading-none select-none pointer-events-none transform rotate-180">"</div>

                  <p className="text-slate-800 text-center font-semibold text-[15px] leading-relaxed relative z-10 px-6 italic">
                    Guides the chapter's academic direction and industry engagement.
                  </p>

                  {/* Overlapping Image */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <div className="w-28 h-28 rounded-full bg-slate-800 flex items-center justify-center border-4 border-[#f8fafc] dark:border-[#050d1a] shadow-xl overflow-hidden transition-transform duration-500 group-hover:scale-105 relative">
                      <img
                        src={new URL('../Assets/Team/Uday sir.png', import.meta.url).href}
                        alt="Dr. G. Uday Kiran"
                        className="w-full h-full object-cover"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                      />
                      <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                    </div>
                  </div>
                </div>

                {/* Name & Title */}
                <div className="text-center mt-2 transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="text-xl font-bold text-[#0f172a] dark:text-white mb-1 uppercase tracking-wide">Dr. G. Uday Kiran</h3>
                  <p className="text-gray-300 text-sm font-medium mb-3">
                    Program Coordinator, Dept. of CSE (AI & ML), BVRIT
                  </p>
                  <a
                    href="mailto:udaykiran.goru@bvrit.ac.in"
                    className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-[#0f172a] dark:text-white text-xs font-semibold tracking-wide transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    udaykiran.goru@bvrit.ac.in
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Card 2 — Student Chairperson */}
            <Reveal direction="left" delay={300} width="100%">
              <div className="flex flex-col items-center group mt-4">
                {/* Quote Box */}
                <div className="relative bg-[#e2e8f0] rounded-xl px-10 py-12 w-full mb-16 shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2">
                  {/* Decorative Quotes */}
                  <div className="absolute top-4 left-6 text-gray-400/60 text-8xl font-serif leading-none select-none pointer-events-none">"</div>
                  <div className="absolute bottom-2 right-6 text-gray-400/60 text-8xl font-serif leading-none select-none pointer-events-none transform rotate-180">"</div>

                  <p className="text-slate-800 text-center font-semibold text-[15px] leading-relaxed relative z-10 px-6 italic">
                    Leads the student executive committee and day-to-day chapter activities.
                  </p>

                  {/* Overlapping Image */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <div className="w-28 h-28 rounded-full bg-slate-800 flex items-center justify-center border-4 border-[#f8fafc] dark:border-[#050d1a] shadow-xl overflow-hidden transition-transform duration-500 group-hover:scale-105 relative">
                      <img
                        src={new URL('../Assets/Team/G. Padmini.jpg', import.meta.url).href}
                        alt="G. Padmini — Chairperson"
                        className="w-full h-full object-cover"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                      />
                      <div className="absolute inset-0 z-20 select-none" onContextMenu={(e) => e.preventDefault()}></div>
                    </div>
                  </div>
                </div>

                {/* Name & Title */}
                <div className="text-center mt-2 transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="text-xl font-bold text-[#0f172a] dark:text-white mb-1 uppercase tracking-wide">G. Padmini</h3>
                  <p className="text-gray-300 text-sm font-medium mb-3">
                    Chairperson, BVRIT ACM Student Chapter
                  </p>
                  <a
                    href="mailto:22211a6642@bvrit.ac.in"
                    className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-[#0f172a] dark:text-white text-xs font-semibold tracking-wide transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    22211a6642@bvrit.ac.in
                  </a>
                </div>
              </div>
            </Reveal>

          </div>

          {/* Meet Full Team Link */}
          <Reveal direction="up" delay={400} width="100%">
            <div className="text-center">
              <Link
                to="/team"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-[#0f172a] dark:text-white font-bold text-base tracking-wide transition-colors duration-300 group"
              >
                Meet the Full Team
                <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ACM Membership CTA Section ──────────── bg9.png */}
      <section
        className="relative pt-12 pb-28 overflow-hidden section-fade-overlay"
        style={{ backgroundImage: "url('/bg9.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="bg-scrim-strong" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] dark:from-[#050d1a] dark:via-transparent dark:to-[#050d1a] z-[3] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-[40px] p-10 md:p-20 shadow-2xl shadow-blue-900/40 relative overflow-hidden border border-blue-500/30 text-center"
            style={{ backgroundImage: "url('/cta_bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            {/* Scrim for readability inside the card */}
            <div className="absolute inset-0 bg-white/70 dark:bg-[#050d1a]/70 backdrop-blur-[2px] pointer-events-none"></div>

            {/* Ambient glows */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <Reveal direction="up" width="100%">
                <span className="inline-block text-cyan-400 font-bold tracking-wider uppercase text-sm mb-4">
                  Join the Global Computing Community
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0f172a] dark:text-white tracking-tight mb-6 leading-tight drop-shadow-lg">
                  Why Join BVRIT <span className="text-cyan-400">ACM</span>?
                </h2>
                <p className="text-blue-50/90 text-lg md:text-xl leading-relaxed mb-12 drop-shadow">
                  The Association for Computing Machinery (ACM) is the world's largest educational and scientific computing society. Becoming a member connects you to a network of peers, premium workshops, and global opportunities.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=studentchaptercsm@bvrit.ac.in&su=I%20am%20interested%20to%20join%20the%20ACM%20organization%20and%20club&body=Hello%20Team%2C%0D%0A%0D%0AI%20am%20writing%20to%20express%20my%20interest%20in%20joining%20the%20BVRIT%20ACM%20organization%20and%20club.%0D%0A%0D%0APlease%20let%20me%20know%20the%20next%20steps%20for%20the%20registration%20process.%0D%0A%0D%0AThanks%20and%20regards%2C%0D%0A%5BYour%20Name%5D%0D%0A%5BYour%20Roll%20Number%2FBranch%5D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center font-bold py-4 px-10 text-lg rounded-full bg-cyan-500 hover:bg-cyan-400 text-[#050d1a] shadow-lg shadow-cyan-500/30 transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Join ACM Club
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center font-bold py-4 px-10 text-lg rounded-full border-2 border-white/30 text-[#0f172a] dark:text-white hover:bg-white/10 hover:border-white/60 bg-transparent backdrop-blur-md transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Contact Chapter
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Section ──────────────────────── bg3.png */}
      <section
        className="relative py-28 overflow-hidden section-fade-overlay"
        style={{ backgroundImage: "url('/bg3.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="bg-scrim-strong" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-transparent to-[#f8fafc] dark:from-[#050d1a] dark:via-transparent dark:to-[#050d1a] z-[3] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">

            {/* Left Info */}
            <div className="w-full lg:w-1/2">
              <Reveal direction="right" width="100%">
                <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] dark:text-white mb-6 tracking-tight">
                  Get in <span className="text-cyan-400">Touch</span>
                </h2>
                <p className="text-blue-700/90 dark:text-blue-100/80 text-lg leading-relaxed mb-10">
                  Have questions about the chapter? Want to collaborate on an event?
                  We'd love to hear from you. Reach out to us and let's build something amazing together.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start space-x-5 group">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/15 backdrop-blur-md shadow-sm border border-blue-400/20 flex items-center justify-center text-blue-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <MailIcon />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-[#0f172a] dark:text-white mb-1">Email Us</h4>
                      <a href="mailto:acm.bvrit@gmail.com" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">studentchaptercsm@bvrit.ac.in</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5 group">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/15 backdrop-blur-md shadow-sm border border-blue-400/20 flex items-center justify-center text-blue-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-[#0f172a] dark:text-white mb-1">Visit Us</h4>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=BVRIT+Narsapur,+Vishnupur,+Telangana+502313"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700/90 dark:text-blue-200/80 font-medium hover:text-cyan-400 transition-colors inline-block"
                      >
                        BVRIT Narsapur, Vishnupur,<br />Telangana 502313
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-1/2">
              <Reveal direction="left" delay={200} width="100%">
                <div className="dark-glass-strong p-8 md:p-10 rounded-3xl shadow-2xl border border-blue-400/15 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-15 -mr-16 -mt-16 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500 rounded-full blur-[80px] opacity-10 -ml-16 -mb-16 pointer-events-none"></div>

                  {isSubmitted ? (
                    <div className="flex flex-col items-center justify-center text-center py-10 relative z-10 h-full min-h-[400px]">
                      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/30 animate-bounce-short">
                        <svg className="w-10 h-10 text-[#0f172a] dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="text-3xl font-bold text-[#0f172a] dark:text-white mb-4">Message Sent!</h3>
                      <p className="text-blue-700 dark:text-blue-200 text-lg max-w-sm">
                        Thank you! Our team will review your query shortly. We'll get back to you soon.
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="mt-8 text-cyan-400 hover:text-[#0f172a] dark:text-white font-semibold transition-colors text-sm"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form className="space-y-5 relative z-10" onSubmit={handleFormSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-sm font-semibold text-blue-700 dark:text-blue-200 mb-2">Full Name</label>
                          <input required type="text" id="name" name="name" className="w-full px-4 py-3.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition-all" placeholder="John Doe" />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-semibold text-blue-700 dark:text-blue-200 mb-2">Phone Number</label>
                          <input type="tel" id="phone" name="phone" className="w-full px-4 py-3.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition-all" placeholder="+91 98765 43210" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-blue-700 dark:text-blue-200 mb-2">Email Address</label>
                        <input required type="email" id="email" name="email" className="w-full px-4 py-3.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition-all" placeholder="john@example.com" />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-blue-700 dark:text-blue-200 mb-2">Message</label>
                        <textarea required id="message" name="message" rows={4} className="w-full px-4 py-3.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition-all resize-none" placeholder="Tell us what's on your mind..."></textarea>
                      </div>

                      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 mt-2">
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <div>
        <Footer />
      </div>

      {/* Social bar */}
      <div className="fixed right-0 bottom-24 z-50 flex flex-col gap-3 bg-[#0a1935]/90 border-l border-t border-b border-blue-500/20 p-2.5 rounded-l-2xl shadow-[-5px_5px_25px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-300">
        <a
          href="https://chat.whatsapp.com/CLfZE6hsbw1JFqKWmEZ31o"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-xl bg-green-500 text-white hover:bg-green-400 flex items-center justify-center transition-all duration-300 hover:-translate-x-1 shadow-md shadow-green-500/20"
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
        <a
          href="https://www.linkedin.com/in/bvrit-acm"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-xl bg-blue-600 text-white hover:bg-blue-500 flex items-center justify-center transition-all duration-300 hover:-translate-x-1 shadow-md shadow-blue-600/20"
          title="Connect on LinkedIn"
        >
          <LinkedInIcon />
        </a>
        <a
          href="https://www.instagram.com/acm_bvritn?igsh=MTNsdXltcmZ1Y2ZtZg=="
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white hover:opacity-90 flex items-center justify-center transition-all duration-300 hover:-translate-x-1 shadow-md"
          title="Follow on Instagram"
        >
          <InstagramIcon />
        </a>
      </div>

    </div>
  );
};

export default HomePage;
