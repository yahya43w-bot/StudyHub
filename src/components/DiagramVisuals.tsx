import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface DiagramProps {
  imageUrl: string | null;
  svgType?: string | null;
  caption: string | null;
}

export function DiagramVisuals({ imageUrl, svgType, caption }: DiagramProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <figure className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <img
          src={imageUrl}
          alt={caption || 'Curriculum scientific diagram'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full max-h-[380px] object-contain bg-white p-2"
        />
        {caption && (
          <figcaption className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (svgType === 'projectile') {
    return (
      <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <svg viewBox="0 0 560 220" className="w-full h-auto" aria-label="Projectile motion parabolic path">
          <line x1="40" y1="185" x2="520" y2="185" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="40" y1="185" x2="40" y2="25" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M 40 185 Q 270 10 500 185" fill="none" stroke="#2563eb" strokeWidth="3" />
          <line x1="40" y1="185" x2="125" y2="95" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="270" cy="97.5" r="5" fill="#2563eb" />
          <line x1="270" y1="97.5" x2="270" y2="185" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="270" y1="97.5" x2="345" y2="97.5" stroke="#059669" strokeWidth="2" />
          <text x="278" y="145" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">H_max</text>
          <text x="350" y="101" fontSize="11" fill="#059669" fontFamily="IBM Plex Mono, monospace">v_x = v_i cos θ (v_y = 0)</text>
          <text x="95" y="168" fontSize="11" fill="#2563eb" fontFamily="IBM Plex Mono, monospace">θ</text>
          <text x="240" y="205" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">Horizontal Range R</text>
        </svg>
        {caption && (
          <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">{caption}</figcaption>
        )}
      </figure>
    );
  }

  if (svgType === 'kinematics') {
    return (
      <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <svg viewBox="0 0 560 220" className="w-full h-auto" aria-label="Velocity time graph">
          <line x1="60" y1="180" x2="500" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="60" y1="180" x2="60" y2="25" stroke="#94a3b8" strokeWidth="1.5" />
          <polygon points="60,180 60,125 420,45 420,180" fill="#dbeafe" fillOpacity="0.65" />
          <line x1="60" y1="125" x2="420" y2="45" stroke="#2563eb" strokeWidth="3" />
          <line x1="60" y1="125" x2="420" y2="125" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="28" y="129" fontSize="11" fill="#2563eb" fontFamily="IBM Plex Mono, monospace">v_i</text>
          <text x="28" y="50" fontSize="11" fill="#2563eb" fontFamily="IBM Plex Mono, monospace">v_f</text>
          <text x="210" y="160" fontSize="11" fill="#1e3a8a" fontFamily="IBM Plex Mono, monospace">Rectangle: v_i · t</text>
          <text x="255" y="108" fontSize="11" fill="#1d4ed8" fontFamily="IBM Plex Mono, monospace">Triangle: ½ a t²</text>
          <text x="415" y="198" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">t</text>
        </svg>
        {caption && (
          <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">{caption}</figcaption>
        )}
      </figure>
    );
  }

  if (svgType === 'equilibrium') {
    return (
      <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <svg viewBox="0 0 560 220" className="w-full h-auto" aria-label="Dynamic equilibrium rate curve">
          <line x1="60" y1="180" x2="500" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="60" y1="180" x2="60" y2="25" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M 60 40 Q 170 110 310 110 L 490 110" fill="none" stroke="#2563eb" strokeWidth="2.8" />
          <path d="M 60 180 Q 170 110 310 110 L 490 110" fill="none" stroke="#059669" strokeWidth="2.8" strokeDasharray="6 3" />
          <line x1="310" y1="30" x2="310" y2="180" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="80" y="55" fontSize="11" fill="#2563eb" fontFamily="IBM Plex Mono, monospace">Forward Rate (Rf)</text>
          <text x="80" y="168" fontSize="11" fill="#059669" fontFamily="IBM Plex Mono, monospace">Reverse Rate (Rr)</text>
          <text x="320" y="98" fontSize="11" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">Equilibrium (Rf = Rr)</text>
        </svg>
        {caption && (
          <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">{caption}</figcaption>
        )}
      </figure>
    );
  }

  if (svgType === 'logic' || svgType === 'vernier' || svgType === 'matrix') {
    return (
      <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <svg viewBox="0 0 560 190" className="w-full h-auto" aria-label="Conceptual schematic">
          <rect x="24" y="24" width="512" height="142" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          {svgType === 'logic' && (
            <g>
              <line x1="60" y1="65" x2="140" y2="65" stroke="#2563eb" strokeWidth="2" />
              <line x1="60" y1="115" x2="140" y2="115" stroke="#2563eb" strokeWidth="2" />
              <path d="M 140 48 L 190 48 A 42 42 0 0 1 190 132 L 140 132 Z" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
              <line x1="232" y1="90" x2="310" y2="90" stroke="#1d4ed8" strokeWidth="2.5" />
              <text x="155" y="94" fontSize="12" fontWeight="bold" fill="#1e3a8a" fontFamily="IBM Plex Mono, monospace">AND</text>
              <text x="330" y="94" fontSize="12" fill="#334155" fontFamily="IBM Plex Mono, monospace">Y = A · B (HIGH only when A=1, B=1)</text>
            </g>
          )}
          {svgType === 'vernier' && (
            <g>
              <rect x="55" y="45" width="450" height="36" fill="#e2e8f0" stroke="#64748b" />
              <rect x="135" y="81" width="220" height="32" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
              {[0,1,2,3,4,5,6,7,8,9,10].map((n) => (
                <line key={n} x1={70 + n * 38} y1="65" x2={70 + n * 38} y2="81" stroke="#334155" strokeWidth="1.5" />
              ))}
              {[0,1,2,3,4,5,6,7,8,9,10].map((n) => (
                <line key={n} x1={148 + n * 18} y1="81" x2={148 + n * 18} y2="98" stroke="#1d4ed8" strokeWidth="1.5" />
              ))}
              <text x="55" y="142" fontSize="11" fill="#1e3a8a" fontFamily="IBM Plex Mono, monospace">Main Scale (1 mm) + Vernier Scale (LC = 0.1 mm)</text>
            </g>
          )}
          {svgType === 'matrix' && (
            <g>
              <text x="65" y="78" fontSize="15" fill="#1e3a8a" fontFamily="IBM Plex Mono, monospace">|A| = [a  b]  ⇒  ad - bc</text>
              <text x="115" y="102" fontSize="15" fill="#1e3a8a" fontFamily="IBM Plex Mono, monospace">[c  d]</text>
              <text x="65" y="138" fontSize="12" fill="#334155" fontFamily="IBM Plex Mono, monospace">Adj(A) swaps main diagonal (a ↔ d) and negates (b, c)</text>
            </g>
          )}
        </svg>
        {caption && (
          <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">{caption}</figcaption>
        )}
      </figure>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 flex items-center gap-4">
      <div className="w-11 h-11 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
        <BookOpen className="w-5 h-5" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Conceptual Reference Visual
        </p>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          {caption || 'Curriculum schematic integrated into chapter revision notes.'}
        </p>
      </div>
    </div>
  );
}
