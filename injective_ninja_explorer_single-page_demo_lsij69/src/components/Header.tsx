import { Globe } from 'lucide-react'
import React from 'react'

export default function Header() {
  return (
    <header className="bg-transparent py-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <h1 className="text-3xl font-bold text-white flex items-center space-x-2">
          <Globe size={32} className="text-blue-400" />
          Injective Ninja 探索指南
        </h1>
      </div>
    </header>
  )
}
