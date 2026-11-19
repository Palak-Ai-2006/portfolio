/**
 * Pre-boot screen shown while the GLB loads. Yellow Macaco-style preloader.
 */
export default function LoadingScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-hud">
      <svg className="mb-6 h-20 w-24" viewBox="0 0 130 100" preserveAspectRatio="xMidYMid meet">
        <path d="M30 0 L0 48 L30 48 L18 100 L130 24 L82 24 L94 0 Z" fill="#070709" />
      </svg>
      <div className="font-mono text-[12px] tracking-[0.3em] text-bg">
        INITIALIZING SYSTEM&nbsp;//&nbsp;<span className="font-bold">BOOT</span>
      </div>
      <div className="mt-8 h-px w-60 bg-bg/40">
        <div className="h-full w-2/3 animate-pulse bg-bg" />
      </div>
    </div>
  );
}
