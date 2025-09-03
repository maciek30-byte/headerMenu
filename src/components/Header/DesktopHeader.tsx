import { LogoComponent } from '../LogoComponent/LogoComponent.tsx'
import { SearchInput } from '../SearchInput/SearchInput.tsx'
import { MenuItem } from '../MenuBar/MenuItem/MenuItem.tsx'
import GiftIcon from '../../assets/icons/headerIcons/gift.svg?react'
import { QuickLinksMenu } from '../QuickLinksMenu'
import { MonsterMenu } from '../MonsterMenu/MonsterMenu.tsx'

const GIVEAWAY = { label: 'Giveaways', icon: GiftIcon }

export const DesktopHeader = () => {
  return (
    <header className="hidden h-[80px] w-full bg-[rgba(0,0,0,1)] align-middle lg:sticky lg:flex
    lg:px-8 lg:gap-12 xl:px-10 xl:gap-14 2xl:px-35 2xl:gap-20 3xl:px-60">
      <div className="flex flex-1 items-center lg:gap-8 xl:gap-10 2xl:gap-20">
        <LogoComponent label="XYZ" />
        <div className="rounded xl: w-[400px] h-[48px] bg-[#1B1B1B]">
          <SearchInput />
        </div>
      </div>

      <div className="flex items-center lg:gap-4 xl:gap-5 2xl:gap-12 3xl:gap-16">
        <MenuItem
          label={GIVEAWAY.label}
          icon={GIVEAWAY.icon}
        />
        <QuickLinksMenu />
        <MonsterMenu />
      </div>
    </header>
  )
}
