import React from 'react'
import { IconType } from 'lucide-react'

interface SectionCardProps {
  title: string
  description: string
  icon: IconType
  imageUrl: string
}

export default function SectionCard({
  title,
  description,
  icon: Icon,
  imageUrl,
}: SectionCardProps) {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-xl bg-gray-800">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-70"></div>
      <div className="relative p-6">
        <Icon size={32} className="text-blue-400 mb-2" />
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </div>
  )
}
