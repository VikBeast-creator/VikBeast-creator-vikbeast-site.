import { useState } from "react";
import { Play } from "lucide-react";

function youtubeEmbed(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1` : null;
}

// Plan video on the Complete Purchase page. Nothing loads until the person taps play.
// Set the file or YouTube link in src/lib/planMedia.ts (PLAN_VIDEOS). Empty = a template box.
export function PlanVideo({ src, title }: { src?: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const yt = src ? youtubeEmbed(src) : null;

  if (playing && src) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
        {yt ? (
          <iframe src={yt} className="h-full w-full" allow="autoplay; encrypted-media" allowFullScreen title={title} />
        ) : (
          <video src={src} controls autoPlay playsInline className="h-full w-full" />
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => src && setPlaying(true)}
      className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg bg-[#0d2233] text-white"
      aria-label={src ? `Play ${title}` : `${title} coming soon`}
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#B3263A] shadow-lg transition-transform group-hover:scale-110">
        <Play className="ml-1 h-8 w-8" fill="currentColor" />
      </span>
      <span className="absolute bottom-3 left-0 right-0 text-center text-sm font-semibold text-white/85">
        {src ? "Tap to play" : "Plan video coming soon"}
      </span>
    </button>
  );
}
