
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { CalendarIcon, MapPinIcon, ClockIcon, InfoIcon } from '../components/icons';
import { api } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import utkarshPoster from '../Assets/events/utkarsh.png';
import dhruvaPoster from '../Assets/events/dhruva.png';
import grivaPoster from '../Assets/events/griva.png';
import ojasPoster from '../Assets/events/ojas.png';
import shreyasPoster from '../Assets/events/shreyas.png';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image: string;
  status: 'live' | 'upcoming' | 'completed';
  registrationDeadline?: string;
  longDescription?: string;
  timeline?: string[];
  mapUrl?: string;
  speakers?: { name: string, title: string }[];
  keyTakeaways?: string[];
  galleryLink?: string;
  registrationLink?: string;
}

const ongoingEvents: Event[] = [
  {
    id: 'utkarsh', title: 'UTKARSH', date: '20/07/2026', location: 'ELN Block, BVRIT',
    description: 'Inauguration ceremony followed by an insightful technical session.',
    image: utkarshPoster, status: 'live', registrationDeadline: '19/07/2026',
    speakers: [{ name: 'Mr. Rahul Sundar', title: 'Project Manager at Saral AI' }],
    registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdrkm26CPNcOhpALhv0pTCT8J9s6TudzCkS3wJTvytPKw1IEQ/viewform',
  },
  {
    id: 'dhruva', title: 'DHRUVA', date: '21/07/2026', location: 'ELN Block, BVRIT',
    description: 'Understand algorithmic truth through data structures, algorithms, and competitive coding.',
    image: dhruvaPoster, status: 'live', registrationDeadline: '20/07/2026',
    speakers: [{ name: 'Dr. Srinivas', title: 'CSE Faculty, BVRIT' }],
    registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdRzmo-IJKsL7SfXr9Ia5_doiUr5Y1p-aFQsP0yL69RerYngA/viewform',
  },
  {
    id: 'griva', title: 'GRIVA', date: '22/07/2026', location: 'ELN Block, BVRIT',
    description: 'An inspiring technical session that bridges the gap of knowledge.',
    image: grivaPoster, status: 'live', registrationDeadline: '21/07/2026',
    speakers: [{ name: 'Prof. Madhavan Mukund', title: 'Eminent Speaker' }],
    registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSciTU917MkEqHPiduzzYfhaM5l5C9PmEqaYNtVpsaNLXW5kOQ/viewform',
  },
  {
    id: 'ojas', title: 'OJAS', date: '23/07/2026', location: 'ELN Block, BVRIT',
    description: 'Faculty Hackathon — collaborate, innovate, and build real-world solutions.',
    image: ojasPoster, status: 'live', registrationDeadline: '22/07/2026',
    registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSeUbyUlklCTTyjedIxHlsFr_QhmkTLSzTvbB_I_3HoiP98unw/viewform',
  },
  {
    id: 'shreyas', title: 'SHREYAS', date: '24/07/2026', location: 'ELN Block, BVRIT',
    description: 'Technical alumni interaction session for networking, career insights, and guidance.',
    image: shreyasPoster, status: 'live', registrationDeadline: '23/07/2026',
  },
];


const SectionHeading: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <Reveal direction="up">
    <div className="flex flex-col items-start text-left mb-16 px-4">
      <h2 className="text-xl md:text-2xl font-bold text-[#0f172a] dark:text-white mb-4 uppercase tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-blue-200/70 max-w-2xl text-lg italic leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  </Reveal>
);

const EventModal: React.FC<{ event: Event; onClose: () => void }> = ({ event, onClose }) => {
  const { theme } = useTheme();
  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      style={{ 
        backgroundImage: theme === 'light' ? `url('/modal_bg-light.jpg')` : `url('/modal_bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay — reduces bg.jpg intensity for readability without hiding it */}
      <div className="fixed inset-0 z-0 bg-[#060e1e]/70 pointer-events-none" />

      {/* Full-screen panel */}
      <div
        className="min-h-screen w-full relative"
        onClick={e => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-12 py-5 border-b border-slate-200 dark:border-white/20 bg-white/80 dark:bg-black/60 backdrop-blur-2xl">
          <div className="flex items-center gap-4">
            <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded border ${
              event.status === 'live' ? 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' :
              event.status === 'completed' ? 'text-slate-400 border-slate-600/40 bg-slate-600/10' :
              'text-blue-400 border-blue-500/40 bg-blue-500/10'
            }`}>
              {event.status}
            </span>
            <h1 className="text-[#0f172a] dark:text-white font-bold text-lg sm:text-xl tracking-tight line-clamp-1 hidden sm:block">
              {event.title}
            </h1>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#0f172a] dark:text-white transition-colors border border-white/10"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Hero section */}
        <div className="relative z-10 px-6 sm:px-12 lg:px-20 pt-12 pb-8">
          <div className="max-w-6xl mx-auto">

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0f172a] dark:text-white mb-6 tracking-tight leading-tight">
              {event.title}
            </h2>

            {/* Key info bar */}
            <div className="flex flex-wrap gap-6 mb-12 pb-12 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center border border-emerald-500/20">
                  <CalendarIcon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-300 uppercase tracking-widest font-bold">Date</p>
                  <p className="text-[#0f172a] dark:text-white font-bold">{event.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center border border-purple-500/20">
                  <MapPinIcon className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-300 uppercase tracking-widest font-bold">Venue</p>
                  <p className="text-[#0f172a] dark:text-white font-bold">{event.location}</p>
                </div>
              </div>
              {event.registrationDeadline && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center border border-red-500/20">
                    <ClockIcon className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-xs text-red-400 uppercase tracking-widest font-bold">Registration Deadline</p>
                    <p className="text-red-300 font-bold">{event.registrationDeadline}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Two-column layout for main content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

              {/* Left column – main content */}
              <div className="lg:col-span-2 space-y-10">

                {/* About */}
                <div className="p-6 rounded-2xl bg-slate-100 dark:bg-black/40 backdrop-blur-md border border-slate-200 dark:border-white/10">
                  <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4">About the Event</h3>
                  <p className="text-slate-700 dark:text-white/90 leading-relaxed text-base font-light">
                    {event.longDescription || event.description}
                  </p>
                </div>

                {/* Speakers */}
                {event.speakers && event.speakers.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">Distinguished Speakers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {event.speakers.map((speaker, i) => (
                        <div key={i} className="relative p-5 rounded-2xl border border-slate-200 dark:border-white/20 bg-slate-100 dark:bg-black/50 backdrop-blur-md overflow-hidden">
                          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/20 rounded-full blur-xl translate-x-4 -translate-y-4" />
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-black text-lg mb-3">
                            {speaker.name.charAt(0)}
                          </div>
                          <h4 className="font-bold text-[#0f172a] dark:text-white text-base leading-snug mb-2">{speaker.name}</h4>
                          <p className="text-slate-200 text-sm whitespace-pre-line leading-relaxed">{speaker.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Takeaways */}
                {event.keyTakeaways && event.keyTakeaways.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">Key Takeaways</h3>
                    <div className="space-y-3">
                      {event.keyTakeaways.map((item, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/15 backdrop-blur-sm">
                          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-[#0f172a] dark:text-white text-xs font-black">{i + 1}</span>
                          </div>
                          <p className="text-slate-700 dark:text-white/90 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right column – poster + links */}
              <div className="space-y-6">

                {/* Event Poster */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mb-4">Event Poster</h3>
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#050d1a]">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-20 blur-xl scale-110"
                      style={{ backgroundImage: `url(${event.image})` }}
                    />
                    <img
                      src={event.image}
                      alt={event.title}
                      className="relative z-10 w-full object-contain max-h-96"
                    />
                  </div>
                </div>

                {/* Gallery link */}
                {event.galleryLink && (
                  <div className="rounded-2xl border border-slate-200 dark:border-white/20 bg-slate-100 dark:bg-black/50 backdrop-blur-md p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl translate-x-4 -translate-y-4" />
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-3">Event Gallery</h3>
                    <p className="text-slate-200 text-sm mb-5 leading-relaxed">
                      View all photos and memories captured during this event on Google Drive.
                    </p>
                    <a
                      href={event.galleryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      View Gallery on Drive
                    </a>
                  </div>
                )}

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="w-full py-4 px-6 rounded-xl border border-slate-300 dark:border-white/25 text-[#0f172a] dark:text-white hover:bg-slate-200 dark:hover:bg-white/15 font-bold uppercase tracking-widest text-sm transition-colors bg-slate-100 dark:bg-black/30 backdrop-blur-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom padding */}
        <div className="h-20" />
      </div>
    </div>
  );
};

const EventCard: React.FC<{ event: Event; index: number; horizontal?: boolean; onInfoClick: () => void }> = ({ event, index, onInfoClick }) => {
  const isLive = event.status === 'live';
  const isCompleted = event.status === 'completed';

  /* ─── Shared Poster Block ─── */
  const PosterBlock = ({ clickable = false }: { clickable?: boolean }) => (
    <div
      className={`relative w-full overflow-hidden bg-slate-100 dark:bg-[#050d1a] ${clickable ? 'cursor-pointer' : ''}`}
      onClick={clickable ? onInfoClick : undefined}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-125 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-40"
        style={{ backgroundImage: `url(${event.image})` }}
      />
      <img
        src={event.image}
        alt={event.title}
        className="relative z-10 block w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]"
      />
      <div className="absolute top-4 left-4 z-20">
        <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded bg-white/90 dark:bg-[#0a1120]/90 backdrop-blur-md border ${isLive ? 'text-emerald-400 border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]' :
          isCompleted ? 'text-slate-400 border-slate-600/30' :
            'text-blue-400 border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.2)]'
          }`}>
          {event.status}
        </span>
      </div>
    </div>
  );

  return (
    <Reveal direction="up" delay={index * 100}>
      <div className={`group bg-white/90 dark:bg-[#0a1120]/90 backdrop-blur-md rounded-xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-700/50 hover:border-blue-500/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative ${isCompleted ? 'w-full' : 'w-full max-w-[390px] mx-auto'}`}>

        {isCompleted ? (
          /* ── PAST EVENT CARD: poster fills space, title + view highlights ── */
          <>
            <PosterBlock clickable />
            <div className="p-6 bg-white dark:bg-[#0a1120] border-t border-slate-200 dark:border-slate-700/50 shrink-0 flex flex-col">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] dark:text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors tracking-tight text-center">
                {event.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-5 text-center">
                {event.description}
              </p>
              <button
                onClick={onInfoClick}
                className="w-full py-4 px-6 font-bold uppercase tracking-widest text-sm rounded-lg transition-all duration-300 flex items-center justify-center border border-slate-700 text-slate-400 hover:bg-slate-800"
              >
                View Highlights
              </button>
            </div>
          </>
        ) : (
          /* ── LIVE / UPCOMING EVENT CARD: poster + full details + register ── */
          <>
            <PosterBlock />
            <div className="p-6 md:p-8 flex flex-col flex-grow text-left">
              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] dark:text-white mb-5 group-hover:text-blue-400 transition-colors tracking-tight leading-snug">
                {event.title}
              </h3>

              {/* Meta row */}
              <div className="flex flex-col gap-3 mb-5 pb-5 border-b border-slate-700/50">
                <div className="flex items-center text-emerald-400 text-sm font-bold uppercase tracking-widest">
                  <CalendarIcon className="w-4 h-4 mr-2 shrink-0" />
                  {event.date}
                </div>
                <div className="flex items-center text-slate-400 text-sm">
                  <MapPinIcon className="w-4 h-4 mr-2 text-slate-500 shrink-0" />
                  <span className="font-medium">{event.location}</span>
                </div>
                {event.registrationDeadline && (
                  <div className="flex items-center text-red-400 text-sm font-bold">
                    <ClockIcon className="w-4 h-4 mr-2 shrink-0" />
                    Registration Deadline: {event.registrationDeadline}
                  </div>
                )}
                {event.speakers && event.speakers.length > 0 && (
                  <div className="flex items-start text-slate-400 text-sm">
                    <InfoIcon className="w-4 h-4 mr-2 mt-0.5 text-slate-500 shrink-0" />
                    <span><span className="font-semibold text-slate-300">Speaker: </span>{event.speakers.map(speaker => speaker.name).join(', ')}</span>
                  </div>
                )}
              </div>

              {/* Short description */}
              <p className="text-slate-500/80 dark:text-slate-300/80 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
                {event.description}
              </p>

              {/* Register Now button */}
              <a
                href={event.registrationLink || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 px-6 font-bold uppercase tracking-widest text-sm rounded-lg transition-all duration-300 flex items-center justify-center shadow-lg shadow-emerald-900/30 ${
                  event.registrationLink
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                }`}
                onClick={e => { if (!event.registrationLink) e.preventDefault(); }}
              >
                {event.registrationLink ? 'Register Now' : 'Open for All'}
              </a>
            </div>
          </>
        )}
      </div>
    </Reveal>
  );
};

const EventsPage: React.FC = () => {
  const { theme } = useTheme();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [pastEvents, setPastEvents] = useState<Event[]>([]);
  const liveEvents = ongoingEvents;

  useEffect(() => {
    const loadPastEvents = async () => {
      const data = await api.getPublicEvents();
      const now = new Date();
      const completed = data
        .filter((item: any) => now >= new Date(item.startDate))
        .map((item: any) => {
          const startDate = new Date(item.startDate);
          const deadline = new Date(item.registrationDeadline);
          return {
            id: item.id,
            title: item.title,
            description: item.shortDescription,
            longDescription: item.description,
            date: startDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            location: item.venue,
            image: item.title?.includes('Inaugural') ? '/inauguration_event.jpeg' : item.posterUrl,
            status: 'completed' as const,
            registrationDeadline: deadline.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            speakers: item.speakers,
            keyTakeaways: item.keyTakeaways,
            galleryLink: item.galleryLink,
          };
        });
      setPastEvents(completed);
    };

    loadPastEvents();
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ backgroundColor: theme === 'light' ? '#f8fafc' : '#050d1a', backgroundImage: theme === 'light' ? "url('/bg23-light.jpg')" : "url('/bg23.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#f8fafc]/78 dark:bg-[#050d1a]/78 pointer-events-none" />
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 pt-[140px] pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

          {/* Modal Overlay */}
          {selectedEvent && (
            <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
          )}

          {/* Page Header */}
          <Reveal direction="up" width="100%">
            <div className="text-center mb-20">


              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] dark:text-white max-w-full mx-auto leading-tight tracking-tight px-2">
                Explore our journey through tech symposia, hackathons, and innovative sessions.
              </h1>
            </div>
          </Reveal>

          {/* Live Events Section */}
          {liveEvents.length > 0 && (
            <section className="mb-12">
              <SectionHeading
                title="Ongoing Events"
                subtitle="Registration is currently open for these active sessions."
              />
              <div className="relative left-1/2 w-[min(calc(100vw-2rem),80rem)] -translate-x-1/2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 px-4">
                {liveEvents.map((event, idx) => (
                  <div key={event.id} className="w-full">
                    <EventCard event={event} index={idx} horizontal={true} onInfoClick={() => setSelectedEvent(event)} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Past Events Section */}
          {pastEvents.length > 0 && (
            <section className="mb-12">
              <SectionHeading
                title="Past Events"
                subtitle="Moments of innovation and collaboration from our recent events."
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
                {pastEvents.map((event, index) => (
                  <div key={event.id} className="w-full">
                    <EventCard event={event} index={index} horizontal={true} onInfoClick={() => setSelectedEvent(event)} />
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* CTA Section - Curved & Centered */}
        <div className="container mx-auto px-4 mb-12 flex justify-center">
          <div className="dark-glass-strong border border-blue-400/15 py-12 md:py-20 px-6 md:px-16 relative overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl shadow-blue-900/30 text-center max-w-6xl w-full flex flex-col items-center justify-center">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px]"></div>

            <div className="relative z-10 flex flex-col items-center">
              <Reveal direction="up">
                <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] dark:text-white mb-6 tracking-tighter uppercase text-center">
                  Have an Event Proposal?
                </h2>
              </Reveal>
              <Reveal direction="up" delay={200}>
                <p className="text-blue-200/70 mb-10 max-w-3xl text-xl md:text-2xl font-light leading-relaxed text-center">
                  If you have an innovative workshop idea or want to collaborate on a session,
                  our leadership is ready to listen. Let's make it happen.
                </p>
              </Reveal>
              <Reveal direction="up" delay={400}>
                <div className="flex justify-center">
                  <Link
                    to="/contact"
                    className="bg-blue-600 text-white font-bold py-5 px-16 rounded-2xl hover:bg-slate-900 hover:text-white transition-all transform hover:scale-105 shadow-xl uppercase tracking-[0.2em] text-sm"
                  >
                    Get in Touch
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
