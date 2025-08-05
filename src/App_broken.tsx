import React, { useState } from 'react'

// Vector Diagram Component
const VectorDiagram: React.FC = () => (
  <svg width="200" height="160" viewBox="0 0 200 160" className="w-full h-auto max-w-[200px]">
    {/* Grid lines */}
    <defs>
      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#374151" strokeWidth="0.5" opacity="0.3"/>
      </pattern>
    </defs>
    <rect width="200" height="160" fill="url(#grid)"/>
    
    {/* Axes */}
    <line x1="20" y1="140" x2="180" y2="140" stroke="#6b7280" strokeWidth="2"/>
    <line x1="20" y1="140" x2="20" y2="20" stroke="#6b7280" strokeWidth="2"/>
    
    {/* Vector arrow */}
    <defs>
      <marker id="arrowhead" markerWidth="10" markerHeight="7" 
              refX="10" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#22d3ee" />
      </marker>
    </defs>
    <line x1="20" y1="140" x2="140" y2="60" stroke="#22d3ee" strokeWidth="3" markerEnd="url(#arrowhead)"/>
    
    {/* Vector components */}
    <line x1="20" y1="140" x2="140" y2="140" stroke="#34d399" strokeWidth="2" strokeDasharray="5,5"/>
    <line x1="140" y1="140" x2="140" y2="60" stroke="#34d399" strokeWidth="2" strokeDasharray="5,5"/>
    
    {/* Labels */}
    <text x="80" y="155" fill="#22d3ee" fontSize="12" textAnchor="middle">x</text>
    <text x="150" y="100" fill="#34d399" fontSize="12" textAnchor="middle">y</text>
    <text x="85" y="95" fill="#f472b6" fontSize="12" textAnchor="middle">v</text>
  </svg>
)

// Matrix Diagram Component
const MatrixDiagram: React.FC = () => (
  <svg width="200" height="160" viewBox="0 0 200 160" className="w-full h-auto max-w-[200px]">
    {/* Matrix bracket left */}
    <path d="M 40 30 L 30 30 L 30 130 L 40 130" stroke="#22d3ee" strokeWidth="3" fill="none"/>
    {/* Matrix bracket right */}
    <path d="M 160 30 L 170 30 L 170 130 L 160 130" stroke="#22d3ee" strokeWidth="3" fill="none"/>
    
    {/* Matrix elements */}
    <rect x="50" y="40" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <rect x="90" y="40" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <rect x="130" y="40" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    
    <rect x="50" y="70" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <rect x="90" y="70" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <rect x="130" y="70" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    
    <rect x="50" y="100" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <rect x="90" y="100" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    <rect x="130" y="100" width="30" height="20" fill="#374151" stroke="#6b7280" strokeWidth="1"/>
    
    {/* Matrix values */}
    <text x="65" y="54" fill="#34d399" fontSize="12" textAnchor="middle">1</text>
    <text x="105" y="54" fill="#34d399" fontSize="12" textAnchor="middle">2</text>
    <text x="145" y="54" fill="#34d399" fontSize="12" textAnchor="middle">3</text>
    
    <text x="65" y="84" fill="#34d399" fontSize="12" textAnchor="middle">4</text>
    <text x="105" y="84" fill="#34d399" fontSize="12" textAnchor="middle">5</text>
    <text x="145" y="84" fill="#34d399" fontSize="12" textAnchor="middle">6</text>
    
    <text x="65" y="114" fill="#34d399" fontSize="12" textAnchor="middle">7</text>
    <text x="105" y="114" fill="#34d399" fontSize="12" textAnchor="middle">8</text>
    <text x="145" y="114" fill="#34d399" fontSize="12" textAnchor="middle">9</text>
    
    {/* Labels */}
    <text x="100" y="145" fill="#f472b6" fontSize="14" textAnchor="middle">3×3 Matrix</text>
  </svg>
)

// Landing Page Component
const LandingPage: React.FC<{ onNext: () => void }> = ({ onNext }) => (
  <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative">
    <div className="max-w-7xl w-full">
      {/* Main Heading */}
      <div className="text-center mb-12 md:mb-16 animate-fadeIn">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 gradient-text">
          Vectors & Matrices
        </h1>
        <div className="mt-6 h-1 w-24 bg-gradient-to-r from-cyan-400 via-emerald-400 to-pink-400 mx-auto rounded-full"></div>
        <p className="text-xl md:text-2xl text-gray-300 mt-8 max-w-3xl mx-auto leading-relaxed">
          Discover the mathematical foundations that power everything from <span className="text-cyan-400">computer graphics</span> to <span className="text-emerald-400">artificial intelligence</span>
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-cyan-400/20 text-6xl animate-float">
        📐
      </div>
      <div className="absolute top-20 right-20 text-emerald-400/20 text-4xl animate-float" 
           style={{ animationDelay: '1s' }}>
        📊
      </div>
      <div className="absolute bottom-20 left-20 text-pink-400/20 text-5xl animate-float" 
           style={{ animationDelay: '2s' }}>
        🧮
      </div>
      <div className="absolute bottom-10 right-10 text-cyan-400/20 text-3xl animate-float" 
           style={{ animationDelay: '0.5s' }}>
        📱
      </div>
    </div>

    {/* Next Button and Name - Bottom Right */}
    <div className="absolute bottom-8 right-8 text-right">
      <button 
        onClick={onNext}
        className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-full text-lg hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl mb-3"
      >
        Next →
      </button>
      <p className="text-gray-400 text-sm">
        Nikhil Shrestha
      </p>
    </div>
  </div>
)

// Cards Page Component
const CardsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
    <div className="max-w-7xl w-full">
      {/* Page Header */}
      <div className="text-center mb-12 md:mb-16 animate-fadeIn">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text">
          Understanding the Basics
        </h1>
        <div className="mt-6 h-1 w-24 bg-gradient-to-r from-cyan-400 via-emerald-400 to-pink-400 mx-auto rounded-full"></div>
      </div>

      {/* Vector and Matrix Cards Section */}
      <div className="mb-16 animate-slideInUp">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Vector Card */}
          <div className="feature-box bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">🧭</span>
                <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">Vectors</h2>
              </div>
              <div className="hidden md:block">
                <VectorDiagram />
              </div>
            </div>
            
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Think of vectors as <span className="text-emerald-400 font-semibold">arrows pointing in space</span> - they have both magnitude (length) and direction. Like a GPS coordinate that tells you exactly where to go and how far.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-emerald-400 mb-3">🌍 Real-World Examples:</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🚗</span>
                  <span><strong className="text-white">Velocity:</strong> Car moving 60 mph northeast</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">💪</span>
                  <span><strong className="text-white">Force:</strong> Pushing a box with 50N downward</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🧲</span>
                  <span><strong className="text-white">Magnetic Field:</strong> Compass needle direction</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🎮</span>
                  <span><strong className="text-white">Game Movement:</strong> Character position in 3D space</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">📱</span>
                  <span><strong className="text-white">Graphics:</strong> RGB color values (red, green, blue)</span>
                </li>
              </ul>
            </div>
            
            <div className="md:hidden mt-6 flex justify-center">
              <VectorDiagram />
            </div>
          </div>

          {/* Matrix Card */}
          <div className="feature-box bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">📊</span>
                <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">Matrices</h2>
              </div>
              <div className="hidden md:block">
                <MatrixDiagram />
              </div>
            </div>
            
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Matrices are <span className="text-emerald-400 font-semibold">rectangular arrays of numbers</span> that organize data in rows and columns. Think of them as super-organized spreadsheets that can transform and manipulate information.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-emerald-400 mb-3">🏢 Real-World Examples:</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🖼️</span>
                  <span><strong className="text-white">Digital Images:</strong> Pixel brightness values in a grid</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">📈</span>
                  <span><strong className="text-white">Spreadsheets:</strong> Sales data organized by month/product</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🎬</span>
                  <span><strong className="text-white">3D Graphics:</strong> Rotation and scaling transformations</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🧬</span>
                  <span><strong className="text-white">DNA Analysis:</strong> Genetic sequence comparisons</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-yellow-400 mt-1">🤖</span>
                  <span><strong className="text-white">AI Networks:</strong> Neural network weights and connections</span>
                </li>
              </ul>
            </div>
            
            <div className="md:hidden mt-6 flex justify-center">
              <MatrixDiagram />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-cyan-400/20 text-6xl animate-float">
        📐
      </div>
      <div className="absolute top-20 right-20 text-emerald-400/20 text-4xl animate-float" 
           style={{ animationDelay: '1s' }}>
        📊
      </div>
      <div className="absolute bottom-20 left-20 text-pink-400/20 text-5xl animate-float" 
           style={{ animationDelay: '2s' }}>
        🧮
      </div>
      <div className="absolute bottom-10 right-10 text-cyan-400/20 text-3xl animate-float" 
           style={{ animationDelay: '0.5s' }}>
        📱
      </div>
    </div>

    {/* Navigation - Bottom */}
    <div className="absolute bottom-8 right-8 text-right flex items-center space-x-4">
      <button 
        onClick={onBack}
        className="bg-gradient-to-r from-gray-600 to-gray-700 text-white font-bold py-3 px-6 rounded-full text-lg hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl"
      >
        ← Back
      </button>
      <div className="text-right">
        <p className="text-gray-400 text-sm">
          Nikhil Shrestha
        </p>
      </div>
    </div>
  </div>
)

function App() {
  const [currentPage, setCurrentPage] = useState(0)

  const goToNextPage = () => {
    setCurrentPage(prev => prev + 1)
  }

  const goToPrevPage = () => {
    setCurrentPage(prev => prev - 1)
  }

  return (
    <div>
      {currentPage === 0 && <LandingPage onNext={goToNextPage} />}
      {currentPage === 1 && <CardsPage onBack={goToPrevPage} />}
    </div>
  )
}

export default App
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      <div className="max-w-7xl w-full">
        {/* Main Heading */}
        <div className="text-center mb-12 md:mb-16 animate-fadeIn">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 gradient-text">
            Vectors & Matrices
          </h1>
          <div className="mt-6 h-1 w-24 bg-gradient-to-r from-cyan-400 via-emerald-400 to-pink-400 mx-auto rounded-full"></div>
        </div>

        {/* Vector and Matrix Cards Section */}
        <div className="mb-16 animate-slideInUp">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Vector Card */}
            <div className="feature-box bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-4xl">🧭</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">Vectors</h2>
                </div>
                <div className="hidden md:block">
                  <VectorDiagram />
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Think of vectors as <span className="text-emerald-400 font-semibold">arrows pointing in space</span> - they have both magnitude (length) and direction. Like a GPS coordinate that tells you exactly where to go and how far.
              </p>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-emerald-400 mb-3">🌍 Real-World Examples:</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🚗</span>
                    <span><strong className="text-white">Velocity:</strong> Car moving 60 mph northeast</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">💪</span>
                    <span><strong className="text-white">Force:</strong> Pushing a box with 50N downward</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🧲</span>
                    <span><strong className="text-white">Magnetic Field:</strong> Compass needle direction</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🎮</span>
                    <span><strong className="text-white">Game Movement:</strong> Character position in 3D space</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">📱</span>
                    <span><strong className="text-white">Graphics:</strong> RGB color values (red, green, blue)</span>
                  </li>
                </ul>
              </div>
              
              <div className="md:hidden mt-6 flex justify-center">
                <VectorDiagram />
              </div>
            </div>

            {/* Matrix Card */}
            <div className="feature-box bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/70 transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-4xl">📊</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">Matrices</h2>
                </div>
                <div className="hidden md:block">
                  <MatrixDiagram />
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Matrices are <span className="text-emerald-400 font-semibold">rectangular arrays of numbers</span> that organize data in rows and columns. Think of them as super-organized spreadsheets that can transform and manipulate information.
              </p>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-emerald-400 mb-3">🏢 Real-World Examples:</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🖼️</span>
                    <span><strong className="text-white">Digital Images:</strong> Pixel brightness values in a grid</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">📈</span>
                    <span><strong className="text-white">Spreadsheets:</strong> Sales data organized by month/product</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🎬</span>
                    <span><strong className="text-white">3D Graphics:</strong> Rotation and scaling transformations</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🧬</span>
                    <span><strong className="text-white">DNA Analysis:</strong> Genetic sequence comparisons</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-yellow-400 mt-1">🤖</span>
                    <span><strong className="text-white">AI Networks:</strong> Neural network weights and connections</span>
                  </li>
                </ul>
              </div>
              
              <div className="md:hidden mt-6 flex justify-center">
                <MatrixDiagram />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-cyan-400/20 text-6xl animate-float">
          📐
        </div>
        <div className="absolute top-20 right-20 text-emerald-400/20 text-4xl animate-float" 
             style={{ animationDelay: '1s' }}>
          📊
        </div>
        <div className="absolute bottom-20 left-20 text-pink-400/20 text-5xl animate-float" 
             style={{ animationDelay: '2s' }}>
          🧮
        </div>
        <div className="absolute bottom-10 right-10 text-cyan-400/20 text-3xl animate-float" 
             style={{ animationDelay: '0.5s' }}>
          📱
        </div>
      </div>

      {/* Next Button and Name - Bottom Right */}
      <div className="absolute bottom-8 right-8 text-right">
        <button className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-full text-lg hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl mb-3">
          Next →
        </button>
        <p className="text-gray-400 text-sm">
          Nikhil Shrestha
        </p>
      </div>
    </div>
  )
}

export default App
