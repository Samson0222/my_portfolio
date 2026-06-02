export default function EtherealBlurBanner() {
  return (
    <section className="py-32">
      <div
        className="max-w-[1200px] w-full mx-auto relative overflow-hidden rounded-3xl p-16 md:p-24"
        style={{
          background: 'color-mix(in srgb, var(--surface) 65%, transparent)',
          backdropFilter: 'blur(48px)',
          WebkitBackdropFilter: 'blur(48px)',
          border: '1px solid var(--border)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.18)',
        }}
      >
        {/* Background blur blobs */}
        <div
          className="absolute -top-16 -left-16 w-64 h-64 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(229,148,0,0.12), transparent)' }}
        />
        <div
          className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(100,155,179,0.10), transparent)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,206,84,0.06), transparent)' }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="gradient-text text-glow text-2xl md:text-3xl font-bold text-center">
            The next chapter is compiling.
          </h2>

          <div className="flex justify-center gap-2 mt-6">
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
