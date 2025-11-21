'use client'

import { signIn } from 'next-auth/react'
import React from 'react'

function Login() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">Welcome</h1>
      <button 
        className="border border-black/40 rounded-md px-3 py-1"
        onClick={() => signIn()}>Login</button>
    </div>
  )
}

export default Login 