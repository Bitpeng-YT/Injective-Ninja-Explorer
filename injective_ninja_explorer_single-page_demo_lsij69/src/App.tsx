import React from 'react'
import Header from './components/Header'
import SectionCard from './components/SectionCard'
import Footer from './components/Footer'
import { DollarSign, Info, Star } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12 space-y-12">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SectionCard
            title="什么是Injective"
            description="Injective 是一个去中心化的 Layer‑2 区块链，提供零手续费、无许可的交易和跨链资产互操作。"
            icon={Info}
            imageUrl="https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80"
          />
          <SectionCard
            title="如何获取INJ代币"
            description="你可以在 Injective 官方钱包、交易所或通过质押/流动性挖矿获得 INJ。"
            icon={DollarSign}
            imageUrl="https://images.unsplash.com/photo-1519985176271-0a1c1b1b1b1b?auto=format&fit=crop&w=800&q=80"
          />
          <SectionCard
            title="热门DApp推荐"
            description="Helix、Mito 等 DApp 为你提供流动性挖矿、跨链桥接与 NFT 市场。"
            icon={Star}
            imageUrl="https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80"
          />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
