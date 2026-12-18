import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";

type Channel = {
  name: string;
  color: string;
  liveUrl: string;
  embedUrl?: string;
};

const youtubeLive = (id: string) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1`;

const CHANNELS: Channel[] = [
  {
    name: "বিটিভি নিউজ",
    color: "#990000",
    liveUrl: "https://btvlive.gov.bd/channel/BTV-News",
    embedUrl: "https://btvlive.gov.bd/channel/BTV-News?autoplay=1&mute=1",
  },
  {
    name: "এনটিভি",
    color: "#006600",
    liveUrl: "https://www.ntvbd.com/livetv",
    embedUrl: youtubeLive("bzkwxuW8Z4k"),
  },
  {
    name: "চ্যানেল ২৪",
    color: "#CC0000",
    liveUrl: "https://www.youtube.com/@channel24digital/live",
    embedUrl: youtubeLive("x7Le8MSfhMw"),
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
    embedUrl: youtubeLive("bDQCnQgRdeQ"),
  },
  {
    name: "যমুনা টিভি",
    color: "#660066",
    liveUrl: "https://www.jamuna.tv/live",
    embedUrl: youtubeLive("jtK7ZV9Zwz8"),
  },
  {
    name: "সময় টিভি",
    color: "#b91c1c",
    liveUrl: "https://somoynews.com.bd/live-tv",
    embedUrl: youtubeLive("Gd66yq0Qy8Q"),
  },
  {
    name: "ইনডিপেনডেন্ট টিভি",
    color: "#166534",
    liveUrl: "https://www.itvbd.com/itvlive",
    embedUrl: youtubeLive("-GpTbaAbX5w"),
  },
  { name: "ডিবিসি নিউজ", color: "#1e40af", liveUrl: "https://dbcnews.tv/live" },
  {
    name: "নিউজ২৪",
    color: "#9f1239",
    liveUrl: "https://www.news24bd.tv/live-tv",
    embedUrl: youtubeLive("uoUNIJjZ0GY"),
  },
  {
    name: "চ্যানেল আই",
    color: "#047857",
    liveUrl: "https://www.channelionline.com/live-tv/",
    embedUrl: youtubeLive("uhdm0-5w6NQ"),
  },
  {
    name: "এটিএন নিউজ",
    color: "#854d0e",
    liveUrl: "https://www.youtube.com/@atnnewsltd/live",
    embedUrl: youtubeLive("oW4IsHsPLYg"),
  },
];

const officialLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline";

function ChannelBox({
  channel,
  playing,
  onPlay,
}: {
  channel: Channel;
  playing: boolean;
  onPlay: () => void;
}) {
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
              onClick={onPlay}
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
            অফিসিয়াল সাইটে দেখুন <ExternalLink className="size-4" aria-hidden="true" />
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
  const [playing, setPlaying] = useState<string>();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {CHANNELS.map((c) => (
        <ChannelBox
          key={c.name}
          channel={c}
          playing={playing === c.name}
          onPlay={() => setPlaying(c.name)}
        />
      ))}
    </div>
  );
}
