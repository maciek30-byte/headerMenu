import MedalIcon from '../../assets/icons/menuIcons/medal.svg?react'
import GiftIcon from '../../assets/icons/headerIcons/gift.svg?react'
import BitcoinIcon from '../../assets/icons/menuIcons/bitcoin.svg?react'
import CheapGamesIcon from '../../assets/icons/menuIcons/cheapGames.svg?react'
import FullMenuIcon from '../../assets/icons/headerIcons/fullMenu.svg?react'

import React from 'react'
import { CategoryDropDown } from './CategoryDropDown/CategoryDropDown.tsx'
import { PromotionBanner } from './PromotionBaner/PromotionBanner.tsx'

interface MobileMenuItemProps {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>> // Typ dla React SVG komponentu
  label: string
  showLabel?: boolean
}

const MobileMenuItem: React.FC<MobileMenuItemProps> = ({
  icon: IconComponent,
  label,
  showLabel = true,
}) => {
  return (
    <button
      type="button"
      className={`inline-flex ${showLabel ? 'flex-col' : ''} group items-center justify-center px-5 hover:bg-gray-800`}
      aria-label={label}
    >
      <IconComponent
        className={`h-6 w-6 text-gray-400 group-hover:text-white ${showLabel ? 'mb-1' : ''} `}
      />
      {showLabel && (
        <span className="text-sm text-gray-400 group-hover:text-white">
          {label}
        </span>
      )}
    </button>
  )
}

export const MobileMenuBar = () => {
  return (
    <>
      <div className="backdrop-blur-menu flex h-[70px] w-full justify-center bg-[#121212]/60 lg:hidden">
        <div className="flex h-full items-center justify-start gap-4 px-4">
          <CategoryDropDown />
          <PromotionBanner />
        </div>
      </div>
      <div className="fixed bottom-0 left-0 z-50 h-16 w-full border-t border-gray-700 bg-[#1E1E1E] md:hidden">
        <div className="mx-auto grid h-full max-w-lg grid-cols-5 font-medium">
          <MobileMenuItem
            icon={MedalIcon}
            label="Bestsellers"
            showLabel={false}
          />
          <MobileMenuItem
            icon={GiftIcon}
            label="Gift Cards"
            showLabel={false}
          />
          <MobileMenuItem
            icon={BitcoinIcon}
            label="Crypto"
            showLabel={false}
          />
          <MobileMenuItem
            icon={CheapGamesIcon}
            label="Cheap Games"
            showLabel={false}
          />
          <MobileMenuItem
            icon={FullMenuIcon}
            label="More"
            showLabel={false}
          />
        </div>
      </div>
    </>
  )
}
