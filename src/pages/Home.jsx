import { useState } from 'react'

function Home() {
  return (
    <div className="p-8 flex gap-8 items-center">
        <img src="/images/me.jpg" className="w-40 h-40 rounded-full" />
        <div>
            <h1 className="text-5xl font-bold">Finnegan McCarty</h1>
            <p className="text-xl text-gray-600 mt-2">I am a senior at Oakland Technical High School<br />in the Computer Science Academy.</p>
        </div>
    </div>
  )
}

export default Home
