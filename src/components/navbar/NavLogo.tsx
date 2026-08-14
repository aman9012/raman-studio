import Link from "next/link";

export default function NavLogo() {
  return (
    <Link
      href="/"
      className="
        group
        flex
        items-center
        gap-4
        select-none
      "
    >
      {/* Logo Mark */}

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          border
          border-[var(--border)]
          bg-white/60
          backdrop-blur-xl
          transition-all
          duration-300
          group-hover:scale-105
          group-hover:border-[var(--accent)]
        "
      >
        <span
          className="
            font-serif
            text-xl
            font-semibold
            text-[var(--text-primary)]
            transition-colors
            duration-300
            group-hover:text-[var(--accent)]
          "
        >
          RS
        </span>
      </div>

      {/* Brand */}

      <div className="leading-none">

        <h1
          className="
            font-serif
            text-xl
            tracking-[0.08em]
            text-[var(--text-primary)]
          "
        >
          Raman
        </h1>

        <p
          className="
            mt-1
            text-[10px]
            uppercase
            tracking-[0.45em]
            text-[var(--text-secondary)]
          "
        >
          Studio
        </p>

      </div>
    </Link>
  );
}