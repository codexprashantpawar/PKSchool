import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PK School',
  description: 'Designed By SunRayz Technology',
  generator: '',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
