import { SearchInputField } from './SearchInputField/SearchInputField'
import { CategoryDropdown } from './CategoryDropdown/CategoryDropdown'
import SearchIcon from '../../assets/icons/headerIcons/search.svg?react'

export const SearchInput = () => {
  return (
    <div className="inline-flex h-[46px] items-center rounded-[4px] bg-[8B8B8B] xl:p-4 gap-4">
        <SearchInputField />
        <SearchIcon className="h-5 w-5 flex-shrink-0 text-white" />
        <div className="h-[26px] w-px bg-[#3E3E3E]"></div>
        <CategoryDropdown />
    </div>
  )
}
