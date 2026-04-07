import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import './globals.css'

export const metadata: Metadata = {
  title: 'Civonex - Public Complaint Management',
  description:
    'Civonex is a transparent public complaint management system that empowers citizens to report and track grievances with real-time updates and AI-powered resolution.',
  keywords: [
    'complaints',
    'transparency',
    'government',
    'public service',
    'issue tracking',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
        </main>
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Civonex</h3>
                <p className="text-gray-400">
                  Transparent complaint management for better public services.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <a href="/complaints" className="hover:text-white transition">
                      View Complaints
                    </a>
                  </li>
                  <li>
                    <a href="/submit" className="hover:text-white transition">
                      Report Issue
                    </a>
                  </li>
                  <li>
                    <a href="/dashboard" className="hover:text-white transition">
                      Dashboard
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Civonex. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
