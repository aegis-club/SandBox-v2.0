import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Trophy, Medal, Crosshair, X, Maximize2 } from 'lucide-react';
import { Mark } from './v3/Mark';
import { Arrow, V3Strip } from './v3/Strip';
import { V3_URL } from './v3/constants';

interface Winner {
  rank: string;
  team: string;
  teamNote?: string;
  track?: string;
  prize: number;
  members: string;
  photo: string;
  photoAlt: string;
  color: string;
}

// Results as written on the prize cheques handed out on 8 March 2026.
// Team members come from the public selected-teams list (public/Accepted_Teams.csv).
const CHAMPION: Winner = {
  rank: 'Hackathon Winner',
  team: 'Object Dump',
  prize: 25000,
  members: 'Saniya, Padmashree, Vishruth, Shreyas',
  photo: '/winners/winner-7.jpg',
  photoAlt: 'Team Object Dump on stage holding the Hackathon Winner cheque for ₹25,000',
  color: '#FFDE59',
};

const RUNNERS_UP: Winner[] = [
  {
    rank: 'First Runner-Up',
    team: 'UMI',
    teamNote: 'Unified Messaging Interface',
    prize: 15000,
    members: 'Jabivulla, Yogesh, Zuvariganendraraddy',
    photo: '/winners/winner-1.jpg',
    photoAlt: 'Team UMI on stage holding the First Runner-Up cheque for ₹15,000',
    color: '#5CE1E6',
  },
  {
    rank: 'Second Runner-Up',
    team: 'Smells Like Team Spirit',
    prize: 10000,
    members: 'Allen, Kanisha, Niha, Gagan',
    photo: '/winners/winner-6.jpg',
    photoAlt: 'Team Smells Like Team Spirit on stage holding the Second Runner-Up cheque for ₹10,000',
    color: '#FF66C4',
  },
];

const TRACK_WINNERS: Winner[] = [
  {
    rank: 'Track Winner',
    team: 'Just-Ship',
    track: 'Threat Detection & Incident Response',
    prize: 5000,
    members: 'Sanjana, Shreehari, Binit, Gourish',
    photo: '/winners/winner-3.jpg',
    photoAlt: 'Team Just-Ship receiving the Threat Detection track winner cheque',
    color: '#ccff00',
  },
  {
    rank: 'Track Winner',
    team: 'Git Push Win',
    track: 'AI Security Copilot',
    prize: 5000,
    members: 'Devansh, Shubham, Keshav, Tanmay',
    photo: '/winners/winner-4.jpg',
    photoAlt: 'Team Git Push Win receiving the AI Security Copilot track winner cheque',
    color: '#5CE1E6',
  },
  {
    rank: 'Track Winner',
    team: 'Why Vice?',
    track: 'Gamification in Cybersecurity',
    prize: 5000,
    members: 'Amogh, Ayesha, Gowri, Angela',
    photo: '/winners/winner-5.jpg',
    photoAlt: 'Team Why Vice? receiving the Gamification in Cybersecurity track winner cheque',
    color: '#FF66C4',
  },
];

const GROUP_PHOTO = {
  src: '/winners/winner-2.jpg',
  alt: 'All the SandBox v2.0 winning teams on stage with their three podium cheques',
};

const ALL_PRIZES = [CHAMPION, ...RUNNERS_UP, ...TRACK_WINNERS];
const TOTAL_PRIZE = ALL_PRIZES.reduce((sum, w) => sum + w.prize, 0);

const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`;

interface Photo {
  src: string;
  alt: string;
}

const PhotoButton: React.FC<{
  photo: Photo;
  onOpen: (photo: Photo) => void;
  className?: string;
}> = ({ photo, onOpen, className = '' }) => (
  <button
    type="button"
    onClick={() => onOpen(photo)}
    className={`group/photo relative block w-full overflow-hidden bg-black cursor-zoom-in ${className}`}
    aria-label={`View larger photo: ${photo.alt}`}
  >
    <img
      src={photo.src}
      alt={photo.alt}
      loading="lazy"
      className="w-full h-full object-cover transition-transform duration-500 group-hover/photo:scale-105"
    />
    <span className="absolute bottom-2 right-2 bg-white border-2 border-black p-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] opacity-90 group-hover/photo:opacity-100">
      <Maximize2 size={16} strokeWidth={3} />
    </span>
  </button>
);

/* A card styled after the giant prize cheques the teams held on stage. */
const ChequeCard: React.FC<{ winner: Winner; onOpen: (photo: Photo) => void; tilt: string }> = ({
  winner,
  onOpen,
  tilt,
}) => (
  <article
    className={`relative pixel-bg-yellow border-4 border-black p-2 md:p-2.5 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 ${tilt}`}
  >
    <div className="bg-white border-4 border-black h-full flex flex-col">
      <PhotoButton
        photo={{ src: winner.photo, alt: winner.photoAlt }}
        onOpen={onOpen}
        className="aspect-video border-b-4 border-black"
      />

      <div className="p-4 md:p-5 flex flex-col gap-3 flex-grow">
        <div className="flex items-center justify-between gap-3">
          <span
            className="inline-flex items-center gap-1.5 border-2 border-black px-2 py-1 text-xs md:text-sm font-black uppercase tracking-wide shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
            style={{ backgroundColor: winner.color }}
          >
            {winner.track ? <Crosshair size={14} strokeWidth={3} /> : <Medal size={14} strokeWidth={3} />}
            {winner.rank}
          </span>
          <span className="font-black text-lg md:text-xl border-2 border-black px-2 py-0.5 bg-[#fffbeb]">
            {rupees(winner.prize)}
          </span>
        </div>

        <div>
          <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-gray-500">Team Name</p>
          <h3
            className="text-3xl md:text-4xl leading-none font-bold border-b-2 border-dashed border-black pb-1"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            {winner.team}
          </h3>
          {winner.teamNote && (
            <p className="text-xs font-bold uppercase tracking-wide text-gray-600 mt-1">{winner.teamNote}</p>
          )}
        </div>

        {winner.track && (
          <div>
            <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-gray-500">Track Name</p>
            <p className="font-black uppercase leading-tight">{winner.track}</p>
          </div>
        )}

        <p className="mt-auto text-sm font-semibold">
          <span className="font-black uppercase text-xs tracking-widest text-gray-500 mr-1">Crew:</span>
          {winner.members}
        </p>
      </div>
    </div>
  </article>
);

const SectionHeading: React.FC<{ children: React.ReactNode; color: string; tilt?: string }> = ({
  children,
  color,
  tilt = '-rotate-1',
}) => (
  <div className="text-center mb-10 md:mb-12">
    <h2 className={`inline-block text-3xl md:text-5xl font-black uppercase tracking-tighter transform ${tilt}`}>
      <span
        className="px-4 md:px-6 py-2 md:py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-block"
        style={{ backgroundColor: color }}
      >
        {children}
      </span>
    </h2>
  </div>
);

const Lightbox: React.FC<{ photo: Photo; onClose: () => void }> = ({ photo, onClose }) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4 md:p-10 animate-fade-in"
      onClick={onClose}
    >
      <figure
        className="relative max-w-6xl w-full bg-white border-4 border-black p-2 md:p-3 shadow-[10px_10px_0px_0px_#FFDE59]"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={photo.src} alt={photo.alt} className="w-full max-h-[78vh] object-contain bg-black" />
        <figcaption className="pt-2 text-sm md:text-base font-bold">{photo.alt}</figcaption>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute -top-5 -right-3 md:-right-5 bg-[#FF66C4] border-4 border-black p-1.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform"
          aria-label="Close photo"
        >
          <X size={24} strokeWidth={3} />
        </button>
      </figure>
    </div>
  );
};

/* Closing block styled like sandbox.aegisclub.site: yellow grid field, ink panel,
   carved SANDBOX strips that open when they scroll into view. */
const V3SendOff: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="v3 v3-send max-w-5xl mx-auto">
      <div className="v3-send__grid">
        <div className="v3-send__left grid-field">
          <h2 className="title">
            GG to
            <br />
            every team.
          </h2>
          <p className="lead">
            Every team that made it through 24 hours of building and breaking earned a spot on this page in spirit.
            Thank you to our judges, mentors, sponsors, volunteers and everyone who stayed up with us.
          </p>
        </div>
        <div className="v3-send__right on-ink">
          <Mark size={56} fg="var(--y)" bg="var(--ink)" title="SBv3" />
          <p className="title" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)' }}>
            Enter the playground. <em>Break the limits.</em>
          </p>
          <p className="lead">SandBox v3.0 lands in 2027.</p>
          <a className="btn btn--y" href={V3_URL} target="_blank" rel="noopener noreferrer">
            <span>Explore SandBox v3.0</span>
            <Arrow />
          </a>
        </div>
      </div>
      <div ref={ref} className="on-ink v3-send__strips">
        <div className="strips">
          <V3Strip tone="yellow" cap="V3.0" sealed={!seen} row={0} count={6} />
          <V3Strip tone="paper" cap="2027" sealed={!seen} row={1} count={6} offset={0.5} />
        </div>
      </div>
    </div>
  );
};

const MARQUEE_TEXT =
  'The Results Are In • Object Dump Takes The Crown • GG To Every Team That Shipped • 24 Hours Of Build, Break, Create • SandBox v2.0 Winners •';

const Winners: React.FC = () => {
  const [openPhoto, setOpenPhoto] = useState<Photo | null>(null);
  const handleOpen = useCallback((photo: Photo) => setOpenPhoto(photo), []);
  const handleClose = useCallback(() => setOpenPhoto(null), []);

  return (
    <section id="winners" className="pt-0 pb-20 bg-[#FFFBEB] border-t-4 border-black">
      <style>{`
        @keyframes winners-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .winners-marquee { animation: winners-marquee 26s linear infinite; }
        @keyframes trophy-bob {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50% { transform: translateY(-6px) rotate(6deg); }
        }
        .trophy-bob { animation: trophy-bob 2.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .winners-marquee, .trophy-bob { animation: none; }
        }
      `}</style>

      {/* Marquee */}
      <div className="w-full overflow-hidden border-y-4 border-black pixel-bg-yellow">
        <div className="winners-marquee flex w-max">
          <p className="whitespace-nowrap py-3 pr-2 font-black text-base md:text-xl uppercase">{MARQUEE_TEXT}</p>
          <p aria-hidden="true" className="whitespace-nowrap py-3 pr-2 font-black text-base md:text-xl uppercase">
            {MARQUEE_TEXT}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-10 md:pt-14">
        {/* Page heading */}
        <div className="text-center mb-6">
          <p
            className="text-2xl md:text-3xl font-bold -rotate-2 inline-block mb-2"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            and the cheques go to...
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            <span className="inline-block bg-[#FFDE59] px-4 md:px-6 py-2 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] -rotate-1">
              SandBox v2.0
            </span>
            <br />
            <span
              className="inline-block mt-3 md:mt-4 text-[#FFDE59] rotate-1"
              style={{ WebkitTextStroke: '2px black' }}
            >
              Winners
            </span>
          </h1>
        </div>

        {/* Quick stats */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-14 md:mb-20">
          {[
            { value: rupees(TOTAL_PRIZE), label: 'Prize money awarded', color: '#FFDE59' },
            { value: String(ALL_PRIZES.length), label: 'Winning teams', color: '#5CE1E6' },
            { value: '3', label: 'Podium spots', color: '#FF66C4' },
            { value: String(TRACK_WINNERS.length), label: 'Track wins', color: '#ccff00' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-4 border-black bg-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] text-center"
            >
              <div className="text-2xl md:text-3xl font-black py-2 border-b-4 border-black" style={{ backgroundColor: stat.color }}>
                {stat.value}
              </div>
              <div className="text-[11px] md:text-xs font-black uppercase tracking-widest py-2 px-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Champion */}
        <div className="max-w-6xl mx-auto mb-16 md:mb-24 relative">
          <div className="absolute -top-8 -left-2 md:-top-10 md:-left-6 z-20 trophy-bob">
            <div className="bg-[#FFDE59] border-4 border-black p-2 md:p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Trophy className="w-8 h-8 md:w-12 md:h-12" strokeWidth={2.5} />
            </div>
          </div>

          <article className="pixel-bg-yellow border-4 border-black p-2 md:p-3 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] md:shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]">
            <div className="bg-white border-4 border-black grid lg:grid-cols-[1.35fr_1fr]">
              <PhotoButton
                photo={{ src: CHAMPION.photo, alt: CHAMPION.photoAlt }}
                onOpen={handleOpen}
                className="aspect-video lg:aspect-auto lg:h-full border-b-4 lg:border-b-0 lg:border-r-4 border-black"
              />

              <div className="p-5 md:p-8 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-black text-[#FFDE59] px-3 py-1 font-black uppercase tracking-widest text-sm md:text-base -rotate-2 shadow-[3px_3px_0px_0px_rgba(255,102,196,1)]">
                    #1 · {CHAMPION.rank}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-500">Team Name</p>
                  <h2
                    className="text-6xl md:text-7xl leading-[0.85] font-bold border-b-4 border-dashed border-black pb-2"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    {CHAMPION.team}
                  </h2>
                </div>

                <div className="flex items-stretch gap-3">
                  <div className="border-4 border-black bg-[#FFDE59] px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-[10px] font-black uppercase tracking-widest">Cash Prize</p>
                    <p className="text-3xl md:text-4xl font-black leading-none">{rupees(CHAMPION.prize)}</p>
                  </div>
                  <p
                    className="self-center text-xl md:text-2xl font-bold leading-tight -rotate-2"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Twenty-five
                    <br />
                    thousand only
                  </p>
                </div>

                <p className="font-semibold md:text-lg">
                  <span className="font-black uppercase text-xs tracking-widest text-gray-500 mr-1">Crew:</span>
                  {CHAMPION.members}
                </p>

                <p className="mt-auto bg-[#fffbeb] border-2 border-black p-3 text-sm md:text-base font-bold">
                  24 hours, one stage, and the biggest cheque in the room. Object Dump broke it, built it back, and
                  took SandBox v2.0.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Runners-up */}
        <SectionHeading color="#5CE1E6">Runners-Up</SectionHeading>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-10 mb-20 md:mb-24">
          <ChequeCard winner={RUNNERS_UP[0]} onOpen={handleOpen} tilt="md:-rotate-1" />
          <ChequeCard winner={RUNNERS_UP[1]} onOpen={handleOpen} tilt="md:rotate-1" />
        </div>

        {/* Track winners */}
        <SectionHeading color="#FF66C4" tilt="rotate-1">
          Track Winners
        </SectionHeading>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 md:mb-24">
          {TRACK_WINNERS.map((winner, index) => (
            <ChequeCard
              key={winner.team}
              winner={winner}
              onOpen={handleOpen}
              tilt={['lg:rotate-1', 'lg:-rotate-1', 'lg:rotate-1'][index]}
            />
          ))}
        </div>

        {/* Group photo */}
        <SectionHeading color="#ccff00">The Whole Podium</SectionHeading>
        <div className="max-w-5xl mx-auto mb-20 md:mb-24">
          <figure className="bg-white border-4 border-black p-2 md:p-3 pb-3 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] -rotate-1 hover:rotate-0 transition-transform duration-300">
            <PhotoButton photo={GROUP_PHOTO} onOpen={handleOpen} className="aspect-video border-4 border-black" />
            <figcaption
              className="text-center text-2xl md:text-3xl font-bold pt-3"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Class of SandBox v2.0, March 2026
            </figcaption>
          </figure>
        </div>

        {/* Thank-you + v3 hand-off, in the SandBox v3.0 visual language */}
        <V3SendOff />
      </div>

      {openPhoto && <Lightbox photo={openPhoto} onClose={handleClose} />}
    </section>
  );
};

export default Winners;
