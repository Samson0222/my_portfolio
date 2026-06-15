export default function EtherealBlurBanner() {
  return (
    <section className="py-24 px-4 md:px-8">
      <div className="max-w-[1200px] w-full mx-auto flex flex-col items-center">
        <div className="flex items-center justify-center gap-4">
          <h2 className="gradient-text text-glow whitespace-nowrap text-[clamp(1rem,4.8vw,2rem)] font-bold">
            The next chapter is compiling
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            {[0, 0.3, 0.6].map((delay) => (
              <span
                key={delay}
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: 'var(--accent-from)', animationDelay: `${delay}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
