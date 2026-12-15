import Link from "next/link";

export function BrandLogo({
  href = "/",
  size = "md",
}: {
  href?: string;
  size?: "sm" | "md" | "lg";
}) {
  const imgSize =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
      ? "h-16 w-16"
      : "h-12 w-12";

  return (
    <Link href={href} className="group inline-flex items-center gap-3">
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-crimson/70 bg-[#05060A] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-crimson ${imgSize}`}
      >
        <img
          src="/images/gojo-logo.jpg"
          alt="Gojo Cinema Logo"
          className="h-full w-full object-contain p-0.5"
        />
      </span>
      <div className="flex flex-col text-left">
        <span className="font-serif text-lg font-bold tracking-[0.14em] text-ink sm:text-xl">
          GOJO <span className="text-crimson">CINEMA</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cobalt">
          Private Cinema · Dining · Celebrations
        </span>
      </div>
    </Link>
  );
}
