import React, { useState } from 'react'

export default function ConnectWalletButton() {
  const [connected, setConnected] = useState(false)

  const toggle = () => setConnected(!connected)

  return (
    <button
      onClick={toggle}
      className={`px-6 py-3 rounded-full font-semibold transition-colors duration-200 ${
        connected
          ? 'bg-green-500 hover:bg-green-600 text-white'
          : 'bg-blue-500 hover:bg-blue-600 text-white'
      }`}
    >
      {connected ? '已连接' : '连接钱包'}
    </button>
  )
}
