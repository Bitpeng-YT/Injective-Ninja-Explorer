import React from 'react'
import ConnectWalletButton from './ConnectWalletButton'
import SubmitButton from './SubmitButton'

export default function Footer() {
  return (
    <footer className="py-8 flex justify-center">
      <ConnectWalletButton />
      <SubmitButton />
    </footer>
  )
}
