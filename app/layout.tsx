import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Mod Queue — Smart Moderation for Discord Communities',
  description: 'AI-powered moderation dashboard that flags problematic messages, categorizes by severity, and suggests mod actions with context. Built for Discord servers with 1000+ members.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5cc8067a-0a2b-4996-8017-0f4fafb5602f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
