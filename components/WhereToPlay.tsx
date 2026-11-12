'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function WhereToPlay() {
  const [isComingSoon, setIsComingSoon] = useState(false)

  const handleClickComingSoon = () => {
    setIsComingSoon(true)
  }

  return (
    <div data-scroll-section className='px-4 md:px-20 flex justify-between items-center font-nova py-10'>
      {isComingSoon && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-black p-6 rounded-lg relative">
            <button
              type="button"
              onClick={() => setIsComingSoon(false)}
              aria-label="Close modal"
              className="absolute top-3 right-3 text-gray-400 hover:text-[#E3FF04] transition-colors cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
            <p className="text-lg font-bold text-[#E3FF04] text-center">Coming Soon!</p>
            <p className="text-gray-600">We're working on adding more platforms. Stay tuned!</p>
          </div>
        </div>
      )}

        <div className="max-w-7xl mx-auto flex flex-col items-start gap-y-5 w-full">
            <span className='text-[#E3FF04] text-sm'>05 / PLATFORMS</span>
            <p className='text-6xl'>Where to Play</p>
            <p className='text-[#878787] text-base md:w-3xl'>You can play our games on various platforms including Steam and itch.io.</p>
            <div className="flex gap-x-1">
              <Link 
                href="https://mayaristudio.itch.io" 
                target="_blank" 
                className="text-[#E3FF04] hover:text-[#d2d99a] inline-block"
              >
                <span
                  aria-label="itch.io logo"
                  className="block w-10 h-10 md:w-20 md:h-20 bg-current mask-[url('/itch.svg')] mask-contain mask-no-repeat mask-center hover:scale-110 duration-500 ease-in-out cursor-pointer"
                />
              </Link>
              <div 
                // href="https://store.steampowered.com/app/1838590/Maya_Ri/" 
                // target="_blank" 
                onClick={handleClickComingSoon}
                className="text-[#E3FF04] hover:text-[#d2d99a] inline-block"
              >
                <span
                  aria-label="Steam logo"
                  className="block w-10 h-10 md:w-20 md:h-20 bg-current mask-[url('/steam.svg')] mask-contain mask-no-repeat mask-center hover:scale-110 duration-500 ease-in-out cursor-pointer"
                />
              </div>
            </div>
        </div>
    </div>
  )
}
