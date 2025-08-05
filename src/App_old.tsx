import React from 'react'

function App() {

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 relative">
      <div className="max-w-7xl w-full">
        {/* Main Heading */}
        <div className="text-center mb-12 md:mb-16 animate-fadeIn">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 gradient-text">
            Vectors & Matrices
          </h1>
          <div className="mt-6 h-1 w-24 bg-gradient-to-r from-cyan-400 via-emerald-400 to-pink-400 mx-auto rounded-full"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-cyan-400/20 text-6xl animate-float">
          📐
        </div>
        <div className="absolute top-20 right-20 text-emerald-400/20 text-4xl animate-float" style={{ animationDelay: '1s' }}>
          📊
        </div>
        <div className="absolute bottom-20 left-20 text-pink-400/20 text-5xl animate-float" style={{ animationDelay: '2s' }}>
          🧮
        </div>
        <div className="absolute bottom-10 right-10 text-cyan-400/20 text-3xl animate-float" style={{ animationDelay: '0.5s' }}>
          �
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
