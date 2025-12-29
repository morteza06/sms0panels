'use client'

import { XMarkIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { ReactNode } from "react"

interface DrawerProps {
  children: ReactNode
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const Drawer = ({ children, isOpen, setIsOpen }: DrawerProps) => {
  return (
    <div
      dir="rtl"
      className={`fixed inset-0 z-50 transition-opacity duration-300 bg-white dark:bg-gray-800 text-black dark:text-white
        ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer panel */}
     <aside
  className={`
    absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl border-l border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-out
    ${isOpen ? "translate-x-0" : "translate-x-full"}
  `}
>

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Image
              src="/assets/logo/logo-dark.png"
              alt="logo"
              width={140}
              height={36}
              className="block dark:hidden"
              priority
            />
            <Image
              src="/assets/logo/logo-light.png"
              alt="logo"
              width={140}
              height={36}
              className="hidden dark:block"
              priority
            />
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <nav className="p-4 overflow-y-auto h-[calc(100%-64px)]">
          {children}
        </nav>
      </aside>
    </div>
  )
}

export default Drawer
