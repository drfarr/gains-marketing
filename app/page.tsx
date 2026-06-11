import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold">gains.world</span>
          <div className="hidden md:flex items-center gap-8 text-sm text-neutral-400">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>
          <a
            href="#download"
            className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-neutral-200 transition"
          >
            Download
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-400 mb-8">
            Your AI-powered gym companion 🏋️
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            Train smarter.<br />Track everything.
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
            Log workouts in seconds, get AI-generated programs, celebrate PRs with friends, and watch your gains compound over time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" id="download">
            <a href="#" className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-neutral-200 transition">
              Download for iOS
            </a>
            <a href="#" className="bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg border border-white/10 hover:bg-white/20 transition">
              Download for Android
            </a>
          </div>
        </div>

        {/* App mockup placeholder */}
        <div className="mt-16 max-w-sm mx-auto">
          <div className="bg-surface-raised rounded-[3rem] p-4 border border-white/10 shadow-2xl shadow-brand/5">
            <div className="bg-surface rounded-[2.5rem] aspect-[9/19] flex items-center justify-center">
              <div className="text-center">
                <p className="text-6xl mb-4">💪</p>
                <p className="text-neutral-500 text-sm">App screenshot here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold">10M+</p>
            <p className="text-neutral-500 text-sm mt-1">Sets logged</p>
          </div>
          <div>
            <p className="text-3xl font-bold">50K+</p>
            <p className="text-neutral-500 text-sm mt-1">Active lifters</p>
          </div>
          <div>
            <p className="text-3xl font-bold">4.9★</p>
            <p className="text-neutral-500 text-sm mt-1">App Store rating</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6" id="features">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-4">Everything you need to grow</h2>
          <p className="text-neutral-400 text-center text-lg mb-16 max-w-2xl mx-auto">
            From your first rep to your biggest PR — gains.world has you covered.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              emoji="🧠"
              title="AI Coach"
              description="Answer 5 questions, get a personalised program in seconds. Exercise-by-exercise reasoning from GPT-4o."
            />
            <FeatureCard
              emoji="📊"
              title="Progress Tracking"
              description="Weight, volume, and estimated 1RM charts. Automatic PR detection with confetti celebrations."
            />
            <FeatureCard
              emoji="⚡"
              title="Lightning Fast Logging"
              description="Log sets in 2 taps. Rest timer, supersets, RPE tracking. Save workouts as templates."
            />
            <FeatureCard
              emoji="👥"
              title="Train Together"
              description="Follow friends, react to workouts, create challenges. Weekly Wrapped cards to flex on Instagram."
            />
            <FeatureCard
              emoji="🏆"
              title="Badges & Streaks"
              description="15 achievement badges, daily streaks with freeze passes, and Monthly Wrapped deep stats."
            />
            <FeatureCard
              emoji="🎨"
              title="Make It Yours"
              description="7 accent colour themes, dark/AMOLED modes, pre-workout mood selector, post-workout moments."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 bg-surface" id="pricing">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Simple pricing</h2>
          <p className="text-neutral-400 text-lg mb-16">Free forever. Upgrade when you&apos;re ready.</p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-black rounded-2xl p-8 border border-white/10 text-left">
              <p className="text-neutral-400 text-sm font-semibold mb-2">FREE</p>
              <p className="text-4xl font-bold mb-6">£0</p>
              <ul className="space-y-3 text-sm text-neutral-300">
                <li>✓ Unlimited workout logging</li>
                <li>✓ Full exercise library</li>
                <li>✓ PR detection & charts</li>
                <li>✓ 3 templates</li>
                <li>✓ 1 AI program generation</li>
                <li>✓ Social feed & reactions</li>
              </ul>
            </div>
            <div className="bg-black rounded-2xl p-8 border-2 border-[#4ECDC4] text-left relative">
              <div className="absolute -top-3 right-6 bg-[#4ECDC4] text-black text-xs font-bold px-3 py-1 rounded-full">
                POPULAR
              </div>
              <p className="text-[#4ECDC4] text-sm font-semibold mb-2">PRO</p>
              <p className="text-4xl font-bold mb-1">£4.99<span className="text-lg text-neutral-400 font-normal">/mo</span></p>
              <p className="text-neutral-500 text-sm mb-6">or £39.99/year (save 33%)</p>
              <ul className="space-y-3 text-sm text-neutral-300">
                <li>✓ Everything in Free</li>
                <li>✓ Unlimited AI programs</li>
                <li>✓ Unlimited templates</li>
                <li>✓ Weekly & Monthly Wrapped</li>
                <li>✓ All colour themes</li>
                <li>✓ Create challenges</li>
                <li>✓ Streak freeze</li>
                <li>✓ No ads</li>
              </ul>
              <p className="text-[#4ECDC4] text-xs mt-6">7-day free trial included</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6" id="faq">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-16">Questions?</h2>
          <div className="space-y-6">
            <FAQ q="Is gains.world free?" a="Yes! Core workout logging, PR tracking, and social features are completely free. Pro unlocks AI programs, themes, and premium stats." />
            <FAQ q="How does the AI coach work?" a="Answer 5 quick questions about your goals, experience, and equipment. Our AI generates a full periodised program with exercise-by-exercise reasoning in under 15 seconds." />
            <FAQ q="Can I cancel Pro anytime?" a="Absolutely. Cancel through your App Store or Google Play settings. You'll keep Pro features until the end of your billing period." />
            <FAQ q="Is my data private?" a="Your workouts are private by default. You choose what to share to the social feed. We never sell your data. Full GDPR compliance with data export and deletion." />
            <FAQ q="What exercises are supported?" a="200+ exercises covering all muscle groups and equipment types. You can also create custom exercises." />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Start tracking your gains</h2>
          <p className="text-neutral-400 text-lg mb-10">Join thousands of lifters who never miss a rep.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-neutral-200 transition">
              Download for iOS
            </a>
            <a href="#" className="bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg border border-white/10 hover:bg-white/20 transition">
              Download for Android
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-lg font-bold">gains.world</span>
          <div className="flex gap-6 text-sm text-neutral-500">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="mailto:support@gains.world">Contact</a>
          </div>
          <p className="text-neutral-600 text-sm">© 2026 gains.world</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ emoji, title, description }: { emoji: string; title: string; description: string }) {
  return (
    <div className="bg-surface-raised rounded-2xl p-6 border border-white/5 hover:border-white/10 transition">
      <p className="text-3xl mb-3">{emoji}</p>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-neutral-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <div className="border-b border-white/5 pb-6">
      <h3 className="text-lg font-semibold mb-2">{q}</h3>
      <p className="text-neutral-400 text-sm leading-relaxed">{a}</p>
    </div>
  );
}
