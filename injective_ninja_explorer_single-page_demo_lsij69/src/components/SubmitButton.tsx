import React from 'react'

export default function SubmitButton() {
  const handleSubmit = () => {
    // TODO: Replace with real submission logic (e.g., wallet transaction, API call)
    console.log('提交已触发')
    alert('提交已触发')
  }

  return (
    <button
      onClick={handleSubmit}
      className="px-6 py-3 rounded-full font-semibold transition-colors duration-200 bg-purple-500 hover:bg-purple-600 text-white ml-4"
    >
      提交
    </button>
  )
}
