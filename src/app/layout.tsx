import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Singing Coach - Master Your Voice',
  description: 'State-of-the-art AI-powered singing coach with real-time pitch detection, voice analysis, and personalized feedback',
  keywords: 'singing coach, voice training, pitch detection, vocal exercises, AI music teacher',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
          {children}
        </div>
      </body>
    </html>
  )
}
