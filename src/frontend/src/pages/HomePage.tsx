import { useNavigate } from '@tanstack/react-router';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[oklch(0.95_0.02_40)] to-[oklch(0.92_0.03_50)] flex flex-col items-center justify-center p-8">
      <main className="max-w-4xl w-full text-center">
        <h1 className="title-fraktur text-5xl md:text-7xl mb-16 text-[oklch(0.25_0.05_30)]">
          𝕸𝖞 𝖑𝖊𝖙𝖙𝖊𝖗𝖘 𝖙𝖔 𝖞𝖔𝖚(sidharth) 😝
        </h1>

        <div className="flex flex-col md:flex-row gap-12 items-center justify-center mb-8">
          <button
            onClick={() => navigate({ to: '/letter1' })}
            className="envelope-container group"
            aria-label="Open Letter 1"
          >
            <img
              src="/assets/generated/envelope-red-1.dim_512x512.png"
              alt="Red sealed envelope"
              className="w-64 h-64 object-contain transition-transform group-hover:scale-105 group-hover:rotate-2 drop-shadow-xl"
            />
            <span className="envelope-label">letter 1</span>
          </button>

          <button
            onClick={() => navigate({ to: '/letter2' })}
            className="envelope-container group"
            aria-label="Open Letter 2"
          >
            <img
              src="/assets/generated/envelope-red-2.dim_512x512.png"
              alt="Red sealed envelope"
              className="w-64 h-64 object-contain transition-transform group-hover:scale-105 group-hover:-rotate-2 drop-shadow-xl"
            />
            <span className="envelope-label">letter 2</span>
          </button>
        </div>

        <p className="text-lg text-[oklch(0.4_0.05_30)] font-medium">
          (pick letter 1 first)
        </p>
      </main>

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
  );
}
