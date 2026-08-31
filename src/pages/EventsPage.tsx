import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { CalendarIcon, MapPinIcon, ClockIcon, UsersIcon, MicIcon } from '../components/icons';
import { useTheme } from '../context/ThemeContext';
import { events, liveEvents, pastEvents, type ChapterEvent, type Photo } from '../data/events';

const statusStyles: Record<ChapterEvent['status'], string> = {
  live: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
  upcoming: 'text-blue-400 border-blue-500/40 bg-blue-500/10',
  completed: 'text-slate-400 border-slate-500/40 bg-slate-500/10',
};

const SectionHeading: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <Reveal direction="up">
    <div className="flex flex-col items-start text-left mb-16 px-4">
      <h2 className="text-xl md:text-2xl font-bold text-[#0f172a] dark:text-white mb-4 uppercase tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 dark:text-blue-200/70 max-w-2xl text-lg italic leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  </Reveal>
);

const FactTile: React.FC<{
  label: string;
  value: string;
  accent: string;
  children: React.ReactNode;
}> = ({ label, value, accent, children }) => (
  <div className="flex items-center gap-3">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${accent}`}>
      {children}
    </div>
    <div>
      <p className="text-xs text-slate-500 dark:text-slate-300 uppercase tracking-widest font-bold">
        {label}
      </p>
      <p className="text-[#0f172a] dark:text-white font-bold">{value}</p>
    </div>
  </div>
);

/** Full-screen photo viewer, opened from the photo grid. */
const Lightbox: React.FC<{
  photos: Photo[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}> = ({ photos, index, onClose, onNavigate }) => {
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + photos.length) % photos.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, photos.length, onClose, onNavigate]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption || 'Event photograph'}
      data-lightbox-open
      className="fixed inset-0 z-[110] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close photo"
        className="absolute top-5 right-5 p-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {photos.length > 1 && (
        <>
          <button
            onClick={e => {
              e.stopPropagation();
              onNavigate((index - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={e => {
              e.stopPropagation();
              onNavigate((index + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <img
        src={photo.url}
        alt={photo.caption || 'Event photograph'}
        onClick={e => e.stopPropagation()}
        className="max-h-[80vh] max-w-full object-contain rounded-lg"
      />

      <div className="mt-5 text-center max-w-2xl" onClick={e => e.stopPropagation()}>
        {photo.caption && <p className="text-white/90 text-sm sm:text-base">{photo.caption}</p>}
        <p className="text-white/40 text-xs mt-2 tabular-nums">
          {index + 1} of {photos.length}
        </p>
      </div>
    </div>
  );
};

const PhotoGrid: React.FC<{ photos: Photo[] }> = ({ photos }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">
        Photographs
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {photos.map((photo, i) => (
          <button
            key={photo.url}
            type="button"
            onClick={() => setLightboxIndex(i)}
            aria-label={photo.caption || `Open photo ${i + 1}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-black/40"
          >
            <img
              src={photo.url}
              alt={photo.caption || `Event photograph ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {photo.caption && (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2 pt-6 text-left text-[11px] leading-snug text-white opacity-0 group-hover:opacity-100 transition-opacity">
                {photo.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
};

const EventModal: React.FC<{ event: ChapterEvent; onClose: () => void }> = ({ event, onClose }) => {
  const { theme } = useTheme();
  const photos = event.photos ?? [];

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      // The lightbox sits above this and handles its own Escape, so only close
      // the event view when no photo is open.
      if (e.key === 'Escape' && !document.querySelector('[data-lightbox-open]')) onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [handleKey]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      className="fixed inset-0 z-[100] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      style={{
        backgroundImage: theme === 'light' ? `url('/modal_bg-light.jpg')` : `url('/modal_bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="fixed inset-0 z-0 bg-[#060e1e]/70 pointer-events-none" />

      <div className="min-h-screen w-full relative" onClick={e => e.stopPropagation()} data-lenis-prevent>
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-12 py-5 border-b border-slate-200 dark:border-white/20 bg-white/80 dark:bg-black/60 backdrop-blur-2xl">
          <div className="flex items-center gap-4">
            <span
              className={`text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded border ${statusStyles[event.status]}`}
            >
              {event.status}
            </span>
            <h1 className="text-[#0f172a] dark:text-white font-bold text-lg sm:text-xl tracking-tight line-clamp-1 hidden sm:block">
              {event.title}
            </h1>
          </div>
          <button
            onClick={onClose}
            aria-label="Close event details"
            className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#0f172a] dark:text-white transition-colors border border-white/10"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="relative z-10 px-6 sm:px-12 lg:px-20 pt-12 pb-8">
          <div className="max-w-6xl mx-auto">

            {event.series && (
              <p className="text-cyan-400 font-bold text-sm tracking-[0.25em] uppercase mb-4">
                {event.series}
              </p>
            )}

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0f172a] dark:text-white mb-3 tracking-tight leading-tight">
              {event.title}
            </h2>

            {event.tagline && (
              <p className="text-xl sm:text-2xl text-slate-600 dark:text-blue-200/80 font-light mb-8">
                {event.tagline}
              </p>
            )}

            <div className="flex flex-wrap gap-6 mb-12 pb-12 border-b border-slate-300 dark:border-white/10">
              <FactTile label="Date" value={event.date} accent="bg-emerald-500/15 border-emerald-500/20">
                <CalendarIcon className="w-5 h-5 text-emerald-400" />
              </FactTile>

              {event.time && (
                <FactTile label="Time" value={event.time} accent="bg-amber-500/15 border-amber-500/20">
                  <ClockIcon className="w-5 h-5 text-amber-400" />
                </FactTile>
              )}

              <FactTile label="Venue" value={event.venue} accent="bg-purple-500/15 border-purple-500/20">
                <MapPinIcon className="w-5 h-5 text-purple-400" />
              </FactTile>

              {event.attendance != null && (
                <FactTile
                  label="Attendance"
                  value={`${event.attendance} participants`}
                  accent="bg-blue-500/15 border-blue-500/20"
                >
                  <UsersIcon className="w-5 h-5 text-blue-400" />
                </FactTile>
              )}

              {event.registrationDeadline && (
                <FactTile
                  label="Registration Deadline"
                  value={event.registrationDeadline}
                  accent="bg-red-500/15 border-red-500/20"
                >
                  <ClockIcon className="w-5 h-5 text-red-400" />
                </FactTile>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

              <div className="lg:col-span-2 space-y-10">

                <div className="p-6 rounded-2xl bg-slate-100 dark:bg-black/40 backdrop-blur-md border border-slate-200 dark:border-white/10">
                  <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4">
                    About the Event
                  </h3>
                  <p className="text-slate-700 dark:text-white/90 leading-relaxed text-base font-light">
                    {event.longDescription || event.description}
                  </p>

                  <dl className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">
                        Organised by
                      </dt>
                      <dd className="text-slate-700 dark:text-white/90">{event.organizer}</dd>
                    </div>
                    {event.collaboration && (
                      <div>
                        <dt className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs mb-1">
                          In collaboration with
                        </dt>
                        <dd className="text-slate-700 dark:text-white/90">{event.collaboration}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                {event.highlights && event.highlights.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">
                      Highlights
                    </h3>
                    <ul className="space-y-3">
                      {event.highlights.map(item => (
                        <li
                          key={item}
                          className="flex items-start gap-4 p-4 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/15 backdrop-blur-sm"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2.5" />
                          <p className="text-slate-700 dark:text-white/90 leading-relaxed">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {photos.length > 0 && <PhotoGrid photos={photos} />}

                {event.speakers && event.speakers.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">
                      From the Speakers
                    </h3>
                    <div className="space-y-5">
                      {event.speakers.map(speaker => (
                        <div
                          key={speaker.name}
                          className="relative p-6 rounded-2xl border border-slate-200 dark:border-white/20 bg-slate-100 dark:bg-black/50 backdrop-blur-md overflow-hidden"
                        >
                          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl translate-x-4 -translate-y-4" />

                          <div className="relative flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-black text-lg">
                              {speaker.name.replace(/^(Dr\.|Mr\.|Ms\.|Prof\.)\s*/, '').charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-bold text-[#0f172a] dark:text-white text-lg leading-snug">
                                {speaker.name}
                              </h4>
                              <p className="text-slate-600 dark:text-slate-300 text-sm whitespace-pre-line leading-relaxed mt-1">
                                {speaker.title}
                              </p>
                            </div>
                          </div>

                          {speaker.talkTitle && (
                            <p className="relative text-[#0f172a] dark:text-white font-semibold italic mb-4 pl-4 border-l-2 border-cyan-400">
                              {speaker.talkTitle}
                            </p>
                          )}

                          {speaker.keyPoints && speaker.keyPoints.length > 0 && (
                            <ul className="relative space-y-2.5">
                              {speaker.keyPoints.map(point => (
                                <li key={point} className="flex items-start gap-3">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                                  <p className="text-slate-700 dark:text-white/85 text-sm leading-relaxed">
                                    {point}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.winners && event.winners.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">
                      Competition Results
                    </h3>
                    <div className="space-y-3">
                      {event.winners.map(winner => (
                        <div
                          key={winner.team}
                          className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/15 backdrop-blur-sm"
                        >
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-amber-500 dark:text-amber-400 mb-1">
                              {winner.position}
                            </p>
                            <p className="text-[#0f172a] dark:text-white font-bold">{winner.team}</p>
                          </div>
                          {winner.prize && (
                            <p className="text-emerald-600 dark:text-emerald-400 font-bold tabular-nums shrink-0">
                              {winner.prize}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.outcomes && event.outcomes.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-6">
                      What Participants Took Away
                    </h3>
                    <ul className="space-y-3">
                      {event.outcomes.map(item => (
                        <li
                          key={item}
                          className="flex items-start gap-4 p-4 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/15 backdrop-blur-sm"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2.5" />
                          <p className="text-slate-700 dark:text-white/90 leading-relaxed">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right column */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mb-4">
                    Event Poster
                  </h3>
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#050d1a]">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-20 blur-xl scale-110"
                      style={{ backgroundImage: `url(${event.poster})` }}
                    />
                    <img
                      src={event.poster}
                      alt={`Poster for ${event.title}`}
                      loading="lazy"
                      className="relative z-10 w-full object-contain max-h-96"
                    />
                  </div>
                </div>

                {event.galleryLink && (
                  <a
                    href={event.galleryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    See all photos
                  </a>
                )}

                {event.registrationLink && event.status !== 'completed' && (
                  <a
                    href={event.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-widest text-xs transition-colors flex items-center justify-center"
                  >
                    Register now
                  </a>
                )}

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

        <div className="h-20" />
      </div>
    </div>
  );
};

const EventCard: React.FC<{ event: ChapterEvent; index: number; onOpen: () => void }> = ({
  event,
  index,
  onOpen,
}) => {
  const isCompleted = event.status === 'completed';

  return (
    <Reveal direction="up" delay={index * 100}>
      <div className="group bg-white/90 dark:bg-[#0a1120]/90 backdrop-blur-md rounded-xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-700/50 hover:border-blue-500/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative w-full">

        <button
          type="button"
          onClick={onOpen}
          aria-label={`View details for ${event.title}`}
          className="relative w-full overflow-hidden bg-slate-100 dark:bg-[#050d1a] cursor-pointer block"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-125 transition-transform duration-700 group-hover:scale-150"
            style={{ backgroundImage: `url(${event.poster})` }}
          />
          <img
            src={event.poster}
            alt={`Poster for ${event.title}`}
            loading="lazy"
            className="relative z-10 block w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          />
          <span
            className={`absolute top-4 left-4 z-20 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded bg-white/90 dark:bg-[#0a1120]/90 backdrop-blur-md border ${statusStyles[event.status]}`}
          >
            {event.status}
          </span>
        </button>

        <div className="p-6 bg-white dark:bg-[#0a1120] border-t border-slate-200 dark:border-slate-700/50 flex flex-col flex-grow">
          {event.series && (
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-2">
              {event.series}
            </p>
          )}

          <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] dark:text-white group-hover:text-blue-500 transition-colors tracking-tight">
            {event.title}
          </h3>

          {event.tagline && (
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">{event.tagline}</p>
          )}

          <div className="flex flex-col gap-2 my-4 py-4 border-y border-slate-200 dark:border-slate-700/50 text-sm">
            <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-bold">
              <CalendarIcon className="w-4 h-4 mr-2 shrink-0" />
              {event.date}
            </div>
            <div className="flex items-center text-slate-500 dark:text-slate-400">
              <MapPinIcon className="w-4 h-4 mr-2 shrink-0" />
              <span className="font-medium">{event.venue}</span>
            </div>
            {event.attendance != null && (
              <div className="flex items-center text-slate-500 dark:text-slate-400">
                <UsersIcon className="w-4 h-4 mr-2 shrink-0" />
                <span className="font-medium">{event.attendance} participants</span>
              </div>
            )}
            {event.speakers && event.speakers.length > 0 && (
              <div className="flex items-start text-slate-500 dark:text-slate-400">
                <MicIcon className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
                <span>{event.speakers.map(s => s.name).join(', ')}</span>
              </div>
            )}
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
            {event.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onOpen}
              className="flex-1 py-3.5 px-6 font-bold uppercase tracking-widest text-sm rounded-lg transition-colors border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isCompleted ? 'View highlights' : 'More info'}
            </button>

            {!isCompleted && event.registrationLink && (
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-6 font-bold uppercase tracking-widest text-sm rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors flex items-center justify-center"
              >
                Register now
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const EventsPage: React.FC = () => {
  const { theme } = useTheme();
  const { eventId } = useParams<{ eventId?: string }>();
  const navigate = useNavigate();

  // The open event is whatever the URL points at, so every event is
  // linkable and the back button works.
  const selectedEvent = eventId ? events.find(e => e.id === eventId) ?? null : null;

  // An unknown id in the URL falls back to the grid rather than a blank screen.
  useEffect(() => {
    if (eventId && !selectedEvent) navigate('/events', { replace: true });
  }, [eventId, selectedEvent, navigate]);

  const openEvent = (event: ChapterEvent) => navigate(`/events/${event.id}`);
  const closeEvent = () => navigate('/events');

  const totalAttendance = pastEvents.reduce((sum, e) => sum + (e.attendance ?? 0), 0);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundColor: theme === 'light' ? '#f8fafc' : '#050d1a',
        backgroundImage: theme === 'light' ? "url('/bg23-light.jpg')" : "url('/bg23.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[#f8fafc]/78 dark:bg-[#050d1a]/78 pointer-events-none" />
      <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 pt-[140px] pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

          {selectedEvent && (
            <EventModal event={selectedEvent} onClose={closeEvent} />
          )}

          <Reveal direction="up" width="100%">
            <div className="text-center mb-16">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] dark:text-white max-w-full mx-auto leading-tight tracking-tight px-2">
                Explore our journey through tech symposia, hackathons, and innovative sessions.
              </h1>

              <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mt-12">
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-[#0f172a] dark:text-white tabular-nums">
                    {pastEvents.length}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">
                    Events held
                  </p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-[#0f172a] dark:text-white tabular-nums">
                    {totalAttendance}+
                  </p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">
                    Participants
                  </p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black text-[#0f172a] dark:text-white tabular-nums">
                    2026
                  </p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">
                    Chapter founded
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {liveEvents.length > 0 && (
            <section className="mb-12">
              <SectionHeading
                title="Ongoing Events"
                subtitle="Registration is currently open for these sessions."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 px-4">
                {liveEvents.map((event, idx) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    index={idx}
                    onOpen={() => openEvent(event)}
                  />
                ))}
              </div>
            </section>
          )}

          {pastEvents.length > 0 && (
            <section className="mb-12">
              <SectionHeading
                title="Past Events"
                subtitle="Highlights, photographs and what our speakers covered."
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
                {pastEvents.map((event, index) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    index={index}
                    onOpen={() => openEvent(event)}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="container mx-auto px-4 mb-12 flex justify-center">
          <div className="dark-glass-strong border border-blue-400/15 py-12 md:py-20 px-6 md:px-16 relative overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl shadow-blue-900/30 text-center max-w-6xl w-full flex flex-col items-center justify-center">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px]" />

            <div className="relative z-10 flex flex-col items-center">
              <Reveal direction="up">
                <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] dark:text-white mb-6 tracking-tighter uppercase text-center">
                  Have an Event Proposal?
                </h2>
              </Reveal>
              <Reveal direction="up" delay={200}>
                <p className="text-slate-600 dark:text-blue-200/70 mb-10 max-w-3xl text-xl md:text-2xl font-light leading-relaxed text-center">
                  If you have an innovative workshop idea or want to collaborate on a session,
                  our leadership is ready to listen. Let's make it happen.
                </p>
              </Reveal>
              <Reveal direction="up" delay={400}>
                <Link
                  to="/contact"
                  className="bg-blue-600 text-white font-bold py-5 px-16 rounded-2xl hover:bg-slate-900 transition-all transform hover:scale-105 shadow-xl uppercase tracking-[0.2em] text-sm inline-block"
                >
                  Get in Touch
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;