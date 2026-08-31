import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { useTheme } from '../context/ThemeContext';

// ✅ IMPORT IMAGES USING EXACT NAMES
import g_padmini from '../Assets/Team/G. Padmini.jpg';
import k_sri_snigdha from '../Assets/Team/K. Sri Snigdha.jpg';
import b_sai_shivani from '../Assets/Team/B. Sai Shivani.jpg';
import g_j_preetham_reddy from '../Assets/Team/G. J. Preetham Reddy.jpg';
import m_yashwanth from '../Assets/Team/M. Yashwanth.jpg';
import k_rohith_reddy from '../Assets/Team/K. Rohith Reddy.jpg';
import g_anvith_reddy from '../Assets/Team/G. Anvith Reddy.jpg';
import ch_vignesh_reddy from '../Assets/Team/Ch. Vignesh Reddy.jpg';
import k_nikita from '../Assets/Team/K. Nikita.jpg';
import l_shritha_reddy from '../Assets/Team/L. Shritha Reddy.jpeg';
import d_cherith_josiah from '../Assets/Team/D. Cherith Josiah.jpg';
import g_mukesh from '../Assets/Team/G. Mukesh.jpg';
import k_yashwanth from '../Assets/Team/K. Yashwanth.jpg';
import n_sri_nikitha from '../Assets/Team/N Sri Nikitha.jpg';
import k_chittesh from '../Assets/Team/K. Chittesh.jpg';
import m_srinidhi from '../Assets/Team/M. Srinidhi.jpg';
import d_mohana_sri_poojitha from '../Assets/Team/D. Mohana Sri Poojitha.jpg';
import m_hansika from '../Assets/Team/M. Hansika.jpg';
import u_nikhat from '../Assets/Team/U. Nikhat.jpg';
import p_suma from '../Assets/Team/P. Suma.jpg';
import m_rohit_kumar from '../Assets/Team/M. Rohit Kumar.jpg';
import k_yukthi_reddy from '../Assets/Team/K. Yukthi Reddy.jpg';
import p_chandana_priya from '../Assets/Team/P. Chandana Priya.jpg';
import n_sneha from '../Assets/Team/N. Sneha.jpg';
import p_valli_sruthi from '../Assets/Team/P. Valli Sruthi.jpg';
import r_akshara from '../Assets/Team/R. Akshara.jpg';
import p_naishika_reddy from '../Assets/Team/P. Naishika Reddy.jpg';
import k_saanvi from '../Assets/Team/K. Saanvi.jpg';
import w_kushal from '../Assets/Team/W. Kushal.jpg';
import m_monish from '../Assets/Team/M. Monish.jpg';

interface Member {
  name: string;
  role: string;
  image?: string;
  membershipId?: string;
  isLead?: boolean;
}

// ─── OFFICER CARD (Office Bearers only — larger, gold accent ring) ───────────
const OfficerCard: React.FC<Member & { index: number }> = ({ name, role, image, index, membershipId }) => {
  const [hovered, setHovered] = useState(false);

  const accentColors: Record<string, string> = {
    'Chairperson': 'ring-amber-400',
    'Vice-Chairperson': 'ring-blue-400',
    'Secretary': 'ring-emerald-400',
    'Joint Secretary': 'ring-rose-400',
    'Treasurer': 'ring-violet-400',
  };
  const badgeColors: Record<string, string> = {
    'Chairperson': 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    'Vice-Chairperson': 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    'Secretary': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    'Joint Secretary': 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    'Treasurer': 'bg-violet-500/20 text-violet-300 border-violet-500/40',
  };
  const accentRing = accentColors[role] ?? 'ring-blue-400';
  const badge = badgeColors[role] ?? 'bg-blue-500/20 text-blue-300 border-blue-500/40';

  return (
    <Reveal direction="up" delay={index * 80} width="100%">
      <div
        className="group flex flex-col items-center text-center cursor-default"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={`relative w-40 h-40 xl:w-44 xl:h-44 mb-5 rounded-full ring-4 ring-offset-2 ring-offset-[#050d1a] mx-auto transition-all duration-500 ${hovered ? accentRing + ' shadow-xl' : 'ring-white/20 shadow-md'}`}>
          <img
            src={image}
            alt={name}
            className="w-full h-full rounded-full object-cover object-top"
          />
          <div className={`absolute inset-0 rounded-full bg-blue-900/10 transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`} />
        </div>

        <div className="space-y-1">
          <h3 className="text-[#0f172a] dark:text-white font-bold text-[17px] tracking-tight leading-snug">{name}</h3>
          <span className={`inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-1 mt-1 rounded-full border ${badge}`}>
            {role}
          </span>
          {membershipId && (
            <p className="text-[10px] text-blue-300/60 font-semibold tracking-wider mt-2 uppercase">ID: {membershipId}</p>
          )}
        </div>
      </div>
    </Reveal>
  );
};

// ─── STANDARD MEMBER CARD ─────────────────────────────────────────────────────
const MemberCard: React.FC<Member & { index: number }> = ({ name, role, image, membershipId, isLead, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal direction="up" delay={index * 60} width="100%">
      <div
        className="group flex flex-col items-center text-center cursor-default"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={`relative w-32 h-32 mb-4 rounded-full transition-all duration-500 ${isLead ? (hovered ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-[#050d1a] shadow-lg shadow-amber-500/30' : 'ring-2 ring-amber-500/70 ring-offset-2 ring-offset-[#050d1a] shadow-md') : (hovered ? 'ring-4 ring-cyan-400 ring-offset-2 ring-offset-[#050d1a] shadow-lg shadow-cyan-500/20' : 'ring-2 ring-white/20 ring-offset-1 ring-offset-[#050d1a] shadow-sm')}`}>
          <img
            src={image}
            alt={name}
            className="w-full h-full rounded-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          {isLead && (
             <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-400 text-white text-[9px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-[0.2em] shadow-md shadow-amber-500/40 whitespace-nowrap z-10 border border-amber-300/50">
               LEAD
             </div>
          )}
        </div>

        <h3 className={`font-semibold text-[15px] leading-tight transition-colors duration-300 mt-2 ${isLead ? (hovered ? 'text-amber-400' : 'text-amber-100') : (hovered ? 'text-cyan-400' : 'text-[#0f172a] dark:text-white')}`}>{name}</h3>
        <p className={`text-xs mt-1 font-medium tracking-wide ${isLead ? 'text-amber-300/70' : 'text-blue-300/70'}`}>{role}</p>
        {membershipId && (
          <p className="text-[10px] text-cyan-500/60 font-semibold tracking-wider mt-1 uppercase">ID: {membershipId}</p>
        )}
      </div>
    </Reveal>
  );
};

// ─── SECTION ─────────────────────────────────────────────────────────────────
const TeamSection: React.FC<{ title: string; members: Member[]; index: number }> = ({ title, members, index }) => {
  const { theme } = useTheme();
  const isReversed = index % 2 === 1;
  const bgImage = theme === 'light'
    ? (index % 2 === 0 ? "url('/moso_21_copy-light.jpg')" : "url('/moso_21-light.jpg')")
    : (index % 2 === 0 ? "url('/moso_21_copy.jpg')" : "url('/moso_21.jpg')");
  const shiftRight = ["Membership Team", "Design & Graphic Team", "Technical Team"].includes(title);

  return (
    <Reveal direction="up" width="100%">
      <section
        className="relative py-14 px-6 lg:px-12 mb-12 rounded-[2.5rem] overflow-hidden border border-blue-500/20 shadow-2xl"
        style={{ backgroundImage: bgImage, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-[#f8fafc]/85 dark:bg-[#050d1a]/85 backdrop-blur-[2px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-16 items-center">
          <div className={`flex flex-col justify-center text-center lg:text-left ${isReversed ? 'lg:order-last lg:text-right' : ''}`}>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-[#0f172a] dark:text-white tracking-tight leading-tight uppercase drop-shadow-md">
              {title}
            </h2>
            <div className={`w-12 h-1.5 bg-cyan-500/80 rounded-full mt-4 mx-auto lg:mx-0 shadow-[0_0_10px_rgba(34,211,238,0.5)] ${isReversed ? 'lg:ml-auto lg:mr-0' : ''}`} />
          </div>

          <div className={`lg:col-span-3 ${isReversed ? 'lg:order-first' : ''} w-full`}>
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-y-10 gap-x-6 w-full justify-items-center">
              {shiftRight && <div className="hidden sm:block"></div>}
              {members.map((m, i) => (
                <MemberCard key={i} {...m} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
};

// ─── PAGE ─────────────────────────────────────────────────────────────────────
const TeamPage = () => {
  const { theme } = useTheme();
  const officeBearers = [
    { name: "G. Padmini", role: "Chairperson", image: g_padmini, membershipId: "4933244" },
    { name: "K. Sri Snigdha", role: "Vice-Chairperson", image: k_sri_snigdha, membershipId: "5737400" },
    { name: "B. Sai Shivani", role: "Secretary", image: b_sai_shivani, membershipId: "7213194" },
    { name: "G. J. Preetham Reddy", role: "Treasurer", image: g_j_preetham_reddy, membershipId: "2436960" },
    { name: "N Sri Nikitha", role: "Joint Secretary", image: n_sri_nikitha, membershipId: "5232935" },
  ];

  const webmasters = [
    { name: "M. Yashwanth", role: "Webmaster", image: m_yashwanth, membershipId: "3665019", isLead: true },
    { name: "K. Chittesh", role: "Webmaster - Junior", image: k_chittesh, membershipId: "366341" },
  ];

  const membership = [
    { name: "K. Rohith Reddy", role: "Membership Chair", image: k_rohith_reddy, membershipId: "2190423", isLead: true },
    { name: "M. Srinidhi", role: "Membership Chair - Junior", image: m_srinidhi, membershipId: "1170575" },
  ];

  const eventTeam = [
    { name: "G. Anvith Reddy", role: "Event Team Lead", image: g_anvith_reddy, membershipId: "4607656", isLead: true },
    { name: "D. Mohana Sri Poojitha", role: "Event Team - Junior", image: d_mohana_sri_poojitha, membershipId: "468501" },
    { name: "M. Hansika", role: "Event Team - Junior", image: m_hansika, membershipId: "148947" },
    { name: "U. Nikhat", role: "Event Team - Junior", image: u_nikhat, membershipId: "856909" },
  ];

  const organisationTeam = [
    { name: "Ch. Vignesh Reddy", role: "Organisation Team Lead", image: ch_vignesh_reddy, membershipId: "5076679", isLead: true },
    { name: "P. Suma", role: "Organisation Team - Junior", image: p_suma, membershipId: "6174032" },
    { name: "M. Rohit Kumar", role: "Organisation Team - Junior", image: m_rohit_kumar, membershipId: "4189082" },
    { name: "K. Yukthi Reddy", role: "Organisation Team - Junior", image: k_yukthi_reddy, membershipId: "8861456" },
    { name: "P. Chandana Priya", role: "Organisation Team - Junior", image: p_chandana_priya, membershipId: "2185507" },
  ];

  const socialMedia = [
    { name: "K. Nikita", role: "Social Media & Publicity Team Lead", image: k_nikita, membershipId: "5517986", isLead: true },
    { name: "N. Sneha", role: "Social Media & Publicity - Junior", image: n_sneha, membershipId: "1399044" },
    { name: "P. Valli Sruthi", role: "Social Media & Publicity - Junior", image: p_valli_sruthi, membershipId: "5825895" },
    { name: "R. Akshara", role: "Social Media & Publicity - Junior", image: r_akshara, membershipId: "282361" },
  ];

  const designTeam = [
    { name: "L. Shritha Reddy", role: "Design & Graphic Team Lead", image: l_shritha_reddy, membershipId: "8253012", isLead: true },
    { name: "P. Naishika Reddy", role: "Design & Graphic Team - Junior", image: p_naishika_reddy, membershipId: "3537952" },
  ];

  const logisticTeam = [
    { name: "D. Cherith Josiah", role: "Logistic Team Lead", image: d_cherith_josiah, membershipId: "946425", isLead: true },
    { name: "K. Saanvi", role: "Logistic Team - Junior", image: k_saanvi, membershipId: "7407424" },
    { name: "W. Kushal", role: "Logistic Team - Junior", image: w_kushal, membershipId: "5842553" },
  ];

  const technicalTeam = [
    { name: "G. Mukesh", role: "Technical Team Lead", image: g_mukesh, membershipId: "5997362", isLead: true },
    { name: "M. Monish", role: "Technical Team - Junior", image: m_monish, membershipId: "8367509" },
  ];

  const financeTeam = [
    { name: "K. Yashwanth", role: "Sponsorship & Finance Support Lead", image: k_yashwanth, membershipId: "5909665", isLead: true },
  ];

  return (
    <div
      className="min-h-screen relative overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: theme === 'light' ? '#f8fafc' : '#050d1a' }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#f8fafc]/90 dark:bg-[#050d1a]/90 pointer-events-none" />
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 pt-[110px] pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

          {/* ── Page Header ────────────────────────────────────────── */}
          <Reveal direction="up" width="100%">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.3em] uppercase font-semibold text-cyan-400 mb-4">
                BVRIT ACM Student Chapter
              </p>
              <h1 className="text-5xl font-extrabold text-[#0f172a] dark:text-white tracking-tight mb-4 drop-shadow-md">
                Our Team
              </h1>
              <p className="text-blue-200/70 text-base lg:text-lg max-w-full mx-auto leading-relaxed whitespace-nowrap">
                The dedicated individuals shaping our chapter's vision, events, and community.
              </p>
            </div>
          </Reveal>

          {/* ── Office Bearers ──────────────────────────────────────── */}
          <Reveal direction="up" width="100%">
            <section
              className="relative py-16 px-4 lg:px-12 mb-12 rounded-[2.5rem] overflow-hidden border border-amber-500/20 shadow-2xl"
              style={{ backgroundImage: theme === 'light' ? "url('/moso_21-light.jpg')" : "url('/moso_21.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="absolute inset-0 bg-[#f8fafc]/85 dark:bg-[#050d1a]/85 backdrop-blur-[2px]" />

              <div className="relative z-10 text-center mb-12">
                <p className="text-xs tracking-[0.25em] uppercase font-semibold text-blue-300/80 mb-3">Leadership</p>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-[#0f172a] dark:text-white uppercase tracking-tight drop-shadow-md">Office Bearers</h2>
                <div className="w-16 h-1.5 bg-amber-500/80 rounded-full mt-5 mx-auto shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
              </div>

              <div className="relative z-10 flex flex-wrap lg:flex-nowrap justify-center gap-6 lg:gap-4 xl:gap-8">
                {officeBearers.map((m, i) => (
                  <div key={i} className="flex justify-center w-full max-w-[11rem] xl:max-w-[12rem]">
                    <OfficerCard {...m} index={i} />
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* ── All Other Teams ─────────────────────────────────────── */}
          <TeamSection title="Webmasters" members={webmasters} index={0} />
          <TeamSection title="Membership Team" members={membership} index={1} />
          <TeamSection title="Event Team" members={eventTeam} index={2} />
          <TeamSection title="Organisation Team" members={organisationTeam} index={3} />
          <TeamSection title="Social Media & Publicity" members={socialMedia} index={4} />
          <TeamSection title="Design & Graphic Team" members={designTeam} index={5} />
          <TeamSection title="Logistic Team" members={logisticTeam} index={6} />
          <TeamSection title="Technical Team" members={technicalTeam} index={7} />
          <TeamSection title="Sponsorship & Finance" members={financeTeam} index={8} />

        </div>
      </div>
    </div>
  );
};

export default TeamPage;