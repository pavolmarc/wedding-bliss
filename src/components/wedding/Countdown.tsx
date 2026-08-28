import { useEffect, useState } from "react";
import { Camera, ExternalLink } from "lucide-react";

const WEDDING_DATE = new Date("2026-09-12T15:00:00+02:00").getTime();
const GOOGLE_PHOTOS_ALBUM_URL =
  import.meta.env.VITE_GOOGLE_PHOTOS_ALBUM_URL ?? "https://photos.app.goo.gl/gdakeqqMgacadEsr6";

function calc() {
  const diff = Math.max(0, WEDDING_DATE - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function hasPhotoAlbumAccess() {
  if (typeof window === "undefined") {
    return false;
  }

  const searchParams = new URLSearchParams(window.location.search);
  if (searchParams.get("photos") === "1") {
    return true;
  }

  const hashQuery = window.location.hash.split("?")[1];
  return hashQuery ? new URLSearchParams(hashQuery).get("photos") === "1" : false;
}

export function Countdown() {
  const [t, setT] = useState(calc);
  const [showPhotoAlbum, setShowPhotoAlbum] = useState(hasPhotoAlbumAccess);
  const hasStarted = showPhotoAlbum || WEDDING_DATE <= Date.now();

  useEffect(() => {
    setShowPhotoAlbum(hasPhotoAlbumAccess());
    const id = window.setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  if (hasStarted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-burgundy/20 bg-background/78 px-5 py-5 text-center shadow-soft backdrop-blur-md sm:px-8">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-primary-foreground">
          <Camera aria-hidden="true" size={22} strokeWidth={1.8} />
        </div>
        <p className="font-serif text-2xl text-burgundy sm:text-3xl">Je to tu!</p>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-foreground/75 sm:text-base">
          Dočkali sme sa! Fotečky prosíme nahrajte tu :)
        </p>
        {GOOGLE_PHOTOS_ALBUM_URL ? (
          <a
            href={GOOGLE_PHOTOS_ALBUM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-7 py-3 text-sm uppercase tracking-wider text-primary-foreground shadow-elegant transition hover:opacity-90"
          >
            Otvoriť fotoalbum
            <ExternalLink aria-hidden="true" size={16} strokeWidth={1.8} />
          </a>
        ) : (
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Link na fotoalbum doplníme po svadbe
          </p>
        )}
      </div>
    );
  }

  const items = [
    { label: "Dní", value: t.days },
    { label: "Hodín", value: t.hours },
    { label: "Minút", value: t.minutes },
    { label: "Sekúnd", value: t.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto">
      {items.map((it) => (
        <div
          key={it.label}
          className="bg-card/70 backdrop-blur-sm border border-border/60 rounded-xl py-4 sm:py-6 text-center shadow-soft"
        >
          <div className="font-serif text-3xl sm:text-5xl text-burgundy tabular-nums">
            {String(it.value).padStart(2, "0")}
          </div>
          <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-muted-foreground mt-1">
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}
