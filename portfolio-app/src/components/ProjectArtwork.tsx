import type { ProjectArtId } from '../data/projects';

interface Props {
  art: ProjectArtId;
  index: string;
  modal?: boolean;
}

const PROJECT_IMAGE_META: Record<ProjectArtId, { src: string; alt: string }> = {
  rescuelink: {
    src: 'assets/projects/rescuelink.jpg',
    alt: 'RescuELINK live citizen safety portal and emergency dispatch dashboard',
  },
  cybertrace: {
    src: 'assets/projects/cybertrace.jpg',
    alt: 'CyberTrace SIH 2026 crypto blockchain and UPI forensics dashboard',
  },
  dharanidrishti: {
    src: 'assets/projects/dharanidrishti.jpg',
    alt: 'DharaniDrishti AI PM GatiShakti executive predictive analytics overview',
  },
  silentmic: {
    src: 'assets/projects/silentmic.jpg',
    alt: 'SilentMic live Google Meet auditorium Q&A and polling web app',
  },
  finpulse: {
    src: 'assets/projects/finpulse.jpg',
    alt: 'FinPulse daily allowance, bank passbook vault, and UPI analytics app screens',
  },
  originflow: {
    src: 'assets/projects/originflow.jpg',
    alt: 'Origin-Flow Android spatial overlay interactive smartphone simulator',
  },
  collegeportal: {
    src: 'assets/projects/collegeportal.jpg',
    alt: 'VVITU College Portal multi-role academic ERP showcase',
  },
};

/**
 * Displays real 16:9 screenshots of each live project framed cleanly inside Midnight Navy (#0F172A).
 */
export function ProjectArtwork({ art, index, modal = false }: Props) {
  const { src, alt } = PROJECT_IMAGE_META[art];

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
      <img
        src={src}
        alt={alt}
        loading={index === '01' ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover object-top transition-transform duration-500 ease-out ${
          modal ? '' : 'group-hover:scale-[1.03]'
        }`}
      />

      {/* Subtle atmospheric edge veil matching the dimmed Midnight Navy & Slate theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: modal
            ? 'linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.42) 38%, rgba(15,23,42,0.08) 72%, rgba(15,23,42,0.28) 100%)'
            : 'linear-gradient(to top, rgba(15,23,42,0.42) 0%, rgba(15,23,42,0.08) 28%, transparent 55%, rgba(15,23,42,0.18) 100%)',
        }}
      />

      <span className="font-kicker absolute left-3.5 top-3 z-20 rounded border border-[rgba(212,175,55,0.35)] bg-[#0F172A]/82 px-2 py-0.5 text-[10.5px] backdrop-blur-sm">
        {index}
      </span>
    </div>
  );
}
