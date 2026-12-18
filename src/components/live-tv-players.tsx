import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";

type Channel = {
  name: string;
  color: string;
  liveUrl: string;
  embedUrl?: string;
};

const CHANNELS: Channel[] = [
  {
    name: "বিটিভি নিউজ",
    color: "#990000",
    liveUrl: "https://btvlive.gov.bd/channel/BTV-News",
    embedUrl: "https://btvlive.gov.bd/channel/BTV-News",
  },
  { name: "এনটিভি", color: "#006600", liveUrl: "https://www.ntvbd.com/livetv" },
  {
    name: "চ্যানেল ২৪",
    color: "#CC0000",
    liveUrl: "https://www.youtube.com/@channel24digital/live",
    embedUrl: "https://www.youtube.com/embed/x7Le8MSfhMw?autoplay=1&mute=1&playsinline=1",
  },
  {
    name: "আরটিভি",
    color: "#003399",
    liveUrl: "https://www.rtvbd.tv/live.php",
    embedUrl: "https://www.youtube-nocookie.com/embed/QPznOv9g7fM?autoplay=1&mute=1&playsinline=1",
  },
  {
    name: "একাত্তর টিভি",
    color: "#333333",
    liveUrl: "https://www.youtube.com/@EkattorTelevision/live",
    embedUrl: "https://www.youtube.com/embed/bDQCnQgRdeQ?autoplay=1&mute=1&playsinline=1",
  },
  { name: "যমুনা টিভি", color: "#660066", liveUrl: "https://www.jamuna.tv/live" },
];

const officialLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline";

function ChannelBox({ channel }: { channel: Channel }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className="flex h-full flex-col border-[6px] p-1 shadow-lg sm:border-[10px]"
      style={{ borderColor: channel.color, backgroundColor: channel.color }}
    >
      <div className="mb-2 flex items-center justify-between px-2 text-white">
        <h3 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider sm:text-sm">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          />
          {channel.name}
        </h3>
        <div className="h-1 w-10 rounded-full bg-white/20" />
      </div>

      <div className="relative aspect-video w-full flex-grow overflow-hidden rounded-sm bg-black shadow-inner">
        {channel.embedUrl ? (
          playing ? (
            <iframe
              src={channel.embedUrl}
              title={channel.name}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${channel.name} চালু করুন`}
              className="absolute inset-0 grid h-full w-full place-items-center bg-black"
            >
              <span className="grid size-14 place-items-center rounded-full bg-white/90 text-black shadow-lg">
                <Play className="size-6 fill-current" aria-hidden="true" />
              </span>
            </button>
          )
        ) : (
          <a
            href={channel.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${officialLinkClass} absolute inset-0 justify-center text-white`}
          >
            লাইভ দেখুন <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>

      {channel.embedUrl && (
        <a
          href={channel.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${officialLinkClass} mt-2 px-2 text-white`}
        >
          অফিসিয়াল লাইভ খুলুন <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function LiveTvPlayers() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {CHANNELS.map((c) => (
        <ChannelBox key={c.name} channel={c} />
      ))}
    </div>
  );
}
