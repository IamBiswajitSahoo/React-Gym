import React from 'react'

type Props = {
    children: React.ReactNode;
    onClickAction: () => void;
}

const MenuButton = ({children, onClickAction}: Props) => {
  return (
    <button 
    className="rounded-md bg-amber-500 p-2  hover:bg-amber-700 hover:text-white transition duration-100"
    onClick={onClickAction}>
        {children}
    </button>
  )
}

export default MenuButton