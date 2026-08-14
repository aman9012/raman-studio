export default function HeroOverlay() {
  return (
    <>
      {/* Soft white wash */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background: `
      linear-gradient(
        90deg,
        rgba(18,22,30,.42) 0%,
        rgba(18,22,30,.28) 24%,
        rgba(18,22,30,.12) 42%,
        transparent 65%
      )
    `,
        }}
      />

      {/* Reading area */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background: `
            linear-gradient(
              90deg,
             
            )
          `,
        }}
      />

      {/* Top navbar fade */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,.18), transparent 22%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 z-[4] h-52"
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,.22), transparent)",
        }}
      />

      {/* Soft light */}
      <div
        className="absolute inset-0 z-[5]"
        style={{
          background:
            "radial-gradient(circle at 82% 28%, rgba(255,255,255,.18), transparent 38%)",
        }}
      />
    </>
  );
}