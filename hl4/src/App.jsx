import React from 'react'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to H&L Signs</h1>
        <p className="text-lg text-gray-300">
          Professional Signage & Window Tinting in Durban.
        </p>
      </main>
    </div>
  )
}

export default App
