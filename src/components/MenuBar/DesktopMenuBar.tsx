import { CategoryDropDown } from './CategoryDropDown/CategoryDropDown.tsx'
import { MenuItem } from './MenuItem/MenuItem.tsx'
import { PromotionBanner } from './PromotionBaner/PromotionBanner.tsx'
import MedalIcon from '../../assets/icons/menuIcons/medal.svg?react'
import BitcoinIcon from '../../assets/icons/menuIcons/bitcoin.svg?react'
import CheapGamesIcon from '../../assets/icons/menuIcons/cheapGames.svg?react'
import PreOrdersIcon from '../../assets/icons/menuIcons/preOrders.svg?react'
import HappyFaceIcon from '../../assets/icons/menuIcons/happyFace.svg?react'
import WindowsIcon from '../../assets/icons/menuIcons/windows.svg?react'

const MENU_ITEMS = [
  { label: 'Bestsellers', icon: MedalIcon },
  { label: 'Cryptocurrency', icon: BitcoinIcon },
  { label: 'Upcoming Games', icon: BitcoinIcon },
  { label: 'Cheap Games', icon: CheapGamesIcon },
  { label: 'Pre-Orders', icon: PreOrdersIcon },
  { label: 'Game Accounts', icon: HappyFaceIcon },
  { label: 'Software', icon: WindowsIcon },
]

export const DesktopMenuBar = () => {
  return (
    <div className="hidden h-[70px] w-full items-center bg-[#121212]/60 lg:flex 2xl:justify-center lg:px-8 xl:px-10 2xl:px-40 3xl:justify-start 3xl:px-60">
      <div className=" flex lg:gap-2 xl:gap-4 2xl:gap-8 3xl:gap-10 lg:px-2 items-center lg:flex-wrap 2xl:flex-nowrap lg:justify-center 3xl:justify-start">
        <CategoryDropDown />
        {MENU_ITEMS.map(({ label, icon }) => (
          <MenuItem key={label} label={label} icon={icon} />
        ))}
        <PromotionBanner />
      </div>
    </div>
  )
}
