import Image from "next/image";

export default function ExperienceLogo({ id, logo, initials, size = "small" }) {
  const large = size === "large";
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-white font-semibold text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300 ${large ? "size-19 rounded-3xl text-3xl shadow-xs shadow-zinc-950/10 md:size-26 md:rounded-4xl md:text-4xl dark:shadow-black/20" : "size-12 rounded-xl text-base"}`}
    >
      {logo ? (
        <Image
          src={logo}
          alt=""
          width={large ? 128 : 48}
          height={large ? 128 : 48}
          className={`size-full object-contain${id === "bueno" ? " p-1" : ""}`}
        />
      ) : (
        initials
      )}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-zinc-950/10 ring-inset dark:ring-white/15" />
    </span>
  );
}
