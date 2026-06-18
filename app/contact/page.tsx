import SocialLinks from '@/components/contact/SocialLinks'
import { Footer } from '@/components/Footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="relative flex-1 flex flex-col items-center justify-center overflow-hidden px-4 md:px-8 py-8">

        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(var(--text-primary) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />

        {/* Top-right accent orb */}
        <div
          className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, color-mix(in srgb, var(--accent-from) 12%, transparent), transparent 70%)',
          }}
        />

        {/* Bottom-left secondary orb */}
        <div
          className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, color-mix(in srgb, var(--accent-secondary) 8%, transparent), transparent 70%)',
          }}
        />

        {/* Dust particles */}
        <div
          className="absolute top-[70%] left-[14%] w-1 h-1 rounded-full animate-pulse pointer-events-none"
          style={{ background: 'var(--accent-secondary)', opacity: 0.4, animationDelay: '1.2s' }}
        />
        <div
          className="absolute top-[35%] left-[8%] w-1 h-1 rounded-full animate-pulse pointer-events-none"
          style={{ background: 'var(--accent-from)', opacity: 0.3, animationDelay: '0.6s' }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center w-full max-w-2xl mx-auto">

          {/* HUD Status Label */}
          <div
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border"
            style={{
              background: 'color-mix(in srgb, var(--surface) 80%, transparent)',
              borderColor: 'var(--border)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: 'var(--accent-from)' }}
            />
            <span
              className="font-mono text-[10px] tracking-widest uppercase"
              style={{ color: 'var(--accent-from)' }}
            >
              Secure_Channel // Active
            </span>
          </div>

          {/* Heading + Subtitle */}
          <div className="text-center space-y-3 mb-12">
            <h1 className="gradient-text text-glow text-4xl md:text-5xl font-bold tracking-tight">
              Get in Touch
            </h1>
            <p
              className="text-sm whitespace-nowrap"
              style={{ color: 'var(--text-secondary)' }}
            >
              Feel free to connect with me via social media or email.
            </p>
          </div>

          {/* Social Links */}
          <SocialLinks />
        </div>
      </main>
      <Footer />
    </div>
  )
}
