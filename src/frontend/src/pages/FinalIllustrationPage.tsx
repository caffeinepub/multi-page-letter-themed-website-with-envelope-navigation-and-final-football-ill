export default function FinalIllustrationPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Repeating pattern background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/assets/generated/pattern-hearts-soccer.dim_512x512.png)',
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <div className="max-w-4xl w-full flex flex-col items-center">
          <img
            src="/assets/generated/illustration-soccer-cheer.dim_1200x900.png"
            alt="A brown guy playing football and a girl in matching jersey cheering from the audience"
            className="w-full max-w-3xl h-auto mb-8 drop-shadow-2xl"
          />
          <h1 className="text-6xl md:text-8xl font-bold text-[oklch(0.3_0.08_30)] title-fraktur">
            forever😃😝
          </h1>
        </div>

        <footer className="mt-16 text-center text-sm text-[oklch(0.5_0.02_30)]">
          © 2026. Built with ❤️ using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[oklch(0.3_0.05_30)]"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
