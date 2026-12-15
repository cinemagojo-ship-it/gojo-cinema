"use client";

import { Facebook, Instagram } from "lucide-react";
import { MouseEvent } from "react";

function extractHandle(url: string, fallback = "gojocinema"): string {
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split("/").filter(Boolean);
    return parts[0] || fallback;
  } catch {
    return fallback;
  }
}

function openInAppOrWeb(
  e: MouseEvent<HTMLAnchorElement>,
  platform: "instagram" | "facebook",
  webUrl: string
) {
  if (typeof navigator === "undefined") return;
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  if (!isAndroid && !isIOS) return;

  e.preventDefault();
  const handle = extractHandle(webUrl);

  if (isAndroid) {
    const fallback = encodeURIComponent(webUrl);
    const intentUrl =
      platform === "instagram"
        ? `intent://www.instagram.com/${handle}/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${fallback};end`
        : `intent://www.facebook.com/${handle}/#Intent;package=com.facebook.katana;scheme=https;S.browser_fallback_url=${fallback};end`;
    window.location.href = intentUrl;
    return;
  }

  const appUrl =
    platform === "instagram"
      ? `instagram://user?username=${encodeURIComponent(handle)}`
      : `fb://facewebmodal/f?href=${encodeURIComponent(webUrl)}`;

  const timer = window.setTimeout(() => {
    if (!document.hidden) {
      window.location.href = webUrl;
    }
  }, 700);

  const onVisibility = () => {
    if (document.hidden) {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);
  window.location.href = appUrl;
}

export function SocialLinks({
  instagramUrl,
  facebookUrl,
  variant = "icon",
}: {
  instagramUrl?: string;
  facebookUrl?: string;
  variant?: "icon" | "buttons";
}) {
  const igUrl = instagramUrl || "https://www.instagram.com/gojocinema";
  const fbUrl = facebookUrl || "https://www.facebook.com/gojocinema";
  const igHandle = extractHandle(igUrl);
  const fbHandle = extractHandle(fbUrl);

  if (variant === "buttons") {
    return (
      <div className="grid grid-cols-2 gap-3">
        <a
          href={igUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => openInAppOrWeb(e, "instagram", igUrl)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-crimson/25 bg-blush/60 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-crimson transition-colors hover:bg-crimson hover:text-white"
        >
          <Instagram className="h-4 w-4 shrink-0" />
          <span>@{igHandle}</span>
        </a>
        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => openInAppOrWeb(e, "facebook", fbUrl)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-cobalt/25 bg-skysoft/70 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cobalt transition-colors hover:bg-cobalt hover:text-white"
        >
          <Facebook className="h-4 w-4 shrink-0" />
          <span>/{fbHandle}</span>
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 pt-1">
      <a
        href={igUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => openInAppOrWeb(e, "instagram", igUrl)}
        aria-label="Gojo Cinema Instagram"
        title={`Instagram @${igHandle}`}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-crimson/25 bg-white text-crimson shadow-sm transition-all hover:bg-crimson hover:text-white"
      >
        <Instagram className="h-4 w-4" />
      </a>
      <a
        href={fbUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => openInAppOrWeb(e, "facebook", fbUrl)}
        aria-label="Gojo Cinema Facebook"
        title={`Facebook /${fbHandle}`}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-cobalt/25 bg-white text-cobalt shadow-sm transition-all hover:bg-cobalt hover:text-white"
      >
        <Facebook className="h-4 w-4" />
      </a>
    </div>
  );
}
