import '../styles/globals.css'
import Navbar from '../components/Navbar'
export const metadata = { title: 'DoctorClinics' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-6">{children}</div>
      </body>
    </html>
  )
}
