import React, { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50 bg-black/20 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <span className="text-2xl font-bold text-white">🛡️</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    CyberGuard Academy
                  </h1>
                  <p className="text-xs text-cyan-300">Learn. Protect. Defend.</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
              Features
            </a>
            <a href="#challenges" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
              Challenges
            </a>
            <a href="#education" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
              Education
            </a>
            <a href="#stats" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
              Impact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-6 py-2 text-cyan-400 border border-cyan-400 rounded-lg hover:bg-cyan-400/10 transition-all duration-200 font-medium">
              Sign In
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-lg shadow-cyan-500/25">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-cyan-400 transition-colors duration-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-cyan-500/20">
            <div className="flex flex-col space-y-4">
              <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
                Features
              </a>
              <a href="#challenges" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
                Challenges
              </a>
              <a href="#education" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
                Education
              </a>
              <a href="#stats" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium">
                Impact
              </a>
              <div className="flex flex-col space-y-2 pt-4 border-t border-cyan-500/20">
                <button className="px-6 py-2 text-cyan-400 border border-cyan-400 rounded-lg hover:bg-cyan-400/10 transition-all duration-200 font-medium text-left">
                  Sign In
                </button>
                <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 font-medium text-left">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header