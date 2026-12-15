import { ExternalLink, MapPin } from "lucide-react";

export function VenueMapCard({
  address,
  compact = false,
}: {
  address: string;
  compact?: boolean;
}) {
  const query = encodeURIComponent(address);
  const embedUrl = `https://maps.google.com/maps?q=${query}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-crimson-soft text-crimson">
            <MapPin className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-crimson">
              Find Us on Google Maps
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-slatecopy sm:text-sm">
              {address}
            </p>
          </div>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cobalt/25 bg-skysoft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cobalt transition-colors hover:bg-cobalt hover:text-white"
        >
          Directions
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className={compact ? "h-52 w-full sm:h-56" : "h-60 w-full sm:h-64"}>
        <iframe
          title="Gojo Cinema Alwar Location Map"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
