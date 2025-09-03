// MobileHeader/MobileHeader.tsx
import { LogoComponent } from '../LogoComponent/LogoComponent.tsx'
import { SearchInput } from '../SearchInput/SearchInput.tsx'
import { MonsterMenu } from '../MonsterMenu/MonsterMenu.tsx'
import { useState } from 'react'

export const MobileHeader = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
  }

  return (
    <div className="w-full bg-[#1E1E1E] p-4 lg:hidden">
      <div className="flex h-16 items-center justify-between p-2">
        <LogoComponent label="XYZ" />
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSearch}
            className="p-2 text-white transition-colors hover:text-gray-300"
            aria-label="find"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Monster Menu */}
          <MonsterMenu />
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t border-gray-600 px-2 pb-2 sm:pb-3">
          <div className="pt-2 sm:pt-3">
            <div className="mx-auto w-full max-w-md">
              <SearchInput />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
