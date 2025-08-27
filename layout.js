import './globals.css'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'BeautyGlow',
  description: 'Mini Amazon-like store'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  )
}
