import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { isSafeImageUrl } from '../lib/firebase';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
}

export function MediaFrame({ src, alt, title, className = '' }: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const validSrc = isSafeImageUrl(src) && !failed ? src : null;

  if (!validSrc) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0B1D3A] via-[#132C54] to-[#071326] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl border border-[#C59B27]/40 bg-[#C59B27]/10 flex items-center justify-center mb-3">
          <Building2 className="w-6 h-6 text-[#C59B27]" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-white max-w-xs">{title || alt}</p>
        <p className="text-xs text-slate-300 mt-1">Ebenezer Investments · Lilongwe</p>
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}
