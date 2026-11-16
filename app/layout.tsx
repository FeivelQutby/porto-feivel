import '../styles/globals.css'

export const metadata = {
  title: 'Feivel Qutby',
  description: 'iOS developer, coding mentor, and product builder.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}