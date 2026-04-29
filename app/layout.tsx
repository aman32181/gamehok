import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gamehok - Gaming Tournaments & Esports',
  description: 'Compete in gaming tournaments, earn rewards, and level up your social game.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: '#001208', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
