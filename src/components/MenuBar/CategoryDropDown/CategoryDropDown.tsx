import { useState } from 'react'
import MenuIcon from '../../../assets/icons/menuIcons/menu.svg?react'
import MenuCarretIcon from '../../../assets/icons/menuIcons/menuCarret.svg?react'

export const CategoryDropDown = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        className="flex h-7 w-[138px] cursor-pointer items-center gap-[10px] transition-opacity hover:opacity-80"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex h-5 w-5 shrink-0 items-center justify-center">
          <MenuIcon className="h-5 w-5 text-white" />
        </div>

        <span
          className="w-[78px] text-[14px] leading-[28px] font-semibold tracking-[0px] text-white"
          style={{
            fontFamily: 'Montserrat',
            color: '#FFFFFF',
          }}
        >
          Categories
        </span>

        <div className="flex h-5 w-5 shrink-0 items-center justify-center">
          <MenuCarretIcon
            className={`h-5 w-5 text-white transition-transform ${isOpen ? 'rotate-180' : ''} `}
          />
        </div>
      </button>

      {isOpen && (
        <div className="dropdown-menu absolute top-full left-0 z-10 mt-1 w-48 backdrop-blur-sm">
          <div className="py-1">
            <a
              href="#"
              className="dropdown-item block px-4 py-2"
            >
              Action Games
            </a>
            <a
              href="#"
              className="dropdown-item block px-4 py-2"
            >
              Adventure
            </a>
            <a
              href="#"
              className="dropdown-item block px-4 py-2"
            >
              RPG
            </a>
            <a
              href="#"
              className="dropdown-item block px-4 py-2"
            >
              Strategy
            </a>
            <a
              href="#"
              className="dropdown-item block px-4 py-2"
            >
              Sports
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

//@TODO move options to MOCK FILE//
//@TODO handle outside click, to close it//
