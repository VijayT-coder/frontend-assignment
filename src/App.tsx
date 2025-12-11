import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <main className="main-container page-padding mt-12">
        <Hero />
        <Features />
      </main>
    </div>
  )
}
