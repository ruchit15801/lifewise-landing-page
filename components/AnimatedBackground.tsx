export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="v12-canvas-glow absolute inset-0" />
      <div className="v12-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_30%,black,transparent)]" />
    </div>
  );
}
