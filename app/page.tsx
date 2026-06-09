export default function Page() {
  const faqs = [
    {
      q: 'How does the AI moderation work?',
      a: 'Your Discord bot forwards messages to our API, which uses OpenAI to score toxicity, spam, and policy violations. Flagged messages appear in your dashboard with severity scores and suggested actions.'
    },
    {
      q: 'Do I need coding skills to set it up?',
      a: 'No. After subscribing you get a step-by-step guide to add the bot to your server and configure webhook URLs — no code required.'
    },
    {
      q: 'What happens to my server messages?',
      a: 'Only flagged messages are stored temporarily for review. All data is encrypted in transit and at rest, and auto-deleted after 30 days.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Community Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Smart Moderation Queue<br />
          <span className="text-[#58a6ff]">for Discord Communities</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          AI-powered dashboard that flags toxic messages, scores severity, and suggests mod actions — so your team spends less time hunting and more time building community.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $39/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
          {[['Real-time', 'Message monitoring'], ['AI-scored', 'Severity levels'], ['One-click', 'Mod actions']].map(([title, sub]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-bold text-sm">{title}</div>
              <div className="text-[#8b949e] text-xs mt-1">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] text-xs font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited flagged message reviews',
              'AI severity scoring (low / medium / high)',
              'Suggested mod actions per message',
              'Multi-channel & multi-server support',
              'Mod audit log & action history',
              'Email alerts for high-severity flags'
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-[#8b949e] text-xs mt-12">
          &copy; {new Date().getFullYear()} Discord Mod Queue. All rights reserved.
        </p>
      </section>
    </main>
  )
}
