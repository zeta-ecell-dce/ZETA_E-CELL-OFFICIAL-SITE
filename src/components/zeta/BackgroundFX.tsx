export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #d0d5dd 1px, transparent 1px), linear-gradient(to bottom, #d0d5dd 1px, transparent 1px)",
          backgroundSize: "33px 33px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
        }}
      />
      {/* Radial blue glows */}
      <div
        className="absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(32,98,255,0.55) 0%, rgba(32,98,255,0) 70%)",
        }}
      />
      <div
        className="absolute right-[-15%] top-[40%] h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(55,213,255,0.5) 0%, rgba(55,213,255,0) 70%)",
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(32,98,255,0.5) 0%, rgba(32,98,255,0) 70%)",
        }}
      />
      {/* Diagonal energy streak */}
      <div
        className="absolute left-0 top-0 h-full w-full"
        style={{
          background:
            "linear-gradient(115deg, transparent 40%, rgba(55,213,255,0.35) 49.7%, rgba(255,255,255,0.9) 50%, rgba(32,98,255,0.35) 50.3%, transparent 60%)",
          opacity: 0.06,
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, #000 100%)",
        }}
      />
    </div>
  );
}
