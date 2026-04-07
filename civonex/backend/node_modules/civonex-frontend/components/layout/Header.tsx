'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '../ui/Button'
import { Menu, X } from 'lucide-react'

export const Header: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [userName, setUserName] = useState('')

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const name = localStorage.getItem('userName')
    if (token) {
      setIsLoggedIn(true)
      setUserName(name || '')
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
    setIsLoggedIn(false)
    window.location.href = '/'
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-2xl font-bold hidden sm:inline">
              <span className="text-blue-600">Civonex</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/complaints" className="text-gray-700 hover:text-blue-600 transition">
              View Complaints
            </Link>
            <Link href="/submit" className="text-gray-700 hover:text-blue-600 transition">
              Raise Complaint
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition">
              Dashboard
            </Link>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link href="/profile">
                  <Button variant="secondary">{userName || 'Profile'}</Button>
                </Link>
                <Button variant="danger" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/sign-in">
                  <Button variant="secondary">Sign In</Button>
                </Link>
                <Link href="/sign-up">
                  <Button variant="primary">Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 border-t border-gray-200 pt-4">
            <Link
              href="/complaints"
              className="block text-gray-700 hover:text-blue-600 transition"
            >
              View Complaints
            </Link>
            <Link
              href="/submit"
              className="block text-gray-700 hover:text-blue-600 transition"
            >
              Raise Complaint
            </Link>
            <Link
              href="/dashboard"
              className="block text-gray-700 hover:text-blue-600 transition"
            >
              Dashboard
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-gray-200">
              {isLoggedIn ? (
                <>
                  <Link href="/profile" className="w-full">
                    <Button variant="secondary" className="w-full">
                      {userName || 'Profile'}
                    </Button>
                  </Link>
                  <Button variant="danger" onClick={handleLogout} className="w-full">
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/sign-in" className="w-full">
                    <Button variant="secondary" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/sign-up" className="w-full">
                    <Button variant="primary" className="w-full">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
