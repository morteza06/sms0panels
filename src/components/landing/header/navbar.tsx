'use client'

import { Disclosure } from "@headlessui/react"
import { Bars3Icon } from "@heroicons/react/24/outline"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

import Drawer from "../header/Drawer"
import Drawerdata from "../header/Drawerdata"
import ThemeToggle from "@/components/ui/ThemeToggle"

interface NavigationItem {
  name: string
  href: string
  current: boolean
}

const navigation: NavigationItem[] = [
  { name: "صفحه اصلی", href: "/", current: false },
  { name: "مشخصات", href: "#features", current: false },
  { name: "راهنما", href: "#guide", current: false },
  { name: "بسته های ویژه", href: "#pricing", current: false },
  { name: "نظرات", href: "#Testimonials", current: false },
  { name: "تماس با ما", href: "#contact", current: false },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header
      dir="rtl"
      className="relative z-30 dark:border-slate-800 bg-white dark:bg-slate-900 border-b border-slate-200"
    >
      <Disclosure as="nav">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">

            {/* Right section – Logo */}
            <Image
                src="/assets/logo/logo-dark.png"
                alt="logo"
                width={160}
                height={40}
                className="block dark:hidden"
                priority
            />
            {/* <Image
                src="/assets/logo/logo-light.png"
                alt="logo"
                width={160}
                height={40}
                className="hidden dark:block"
                priority
            /> */}

            {/* Center section – Desktop navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={classNames(
                    item.current
                      ? "text-teal-600"
                      : "text-slate-700 dark:text-slate-300 hover:text-teal-600",
                    "text-sm font-medium transition"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Left section – Actions */}
            <div className="flex items-center gap-3">

              <ThemeToggle />

              <Link
                href="/register"
                className="hidden sm:inline-flex rounded-lg border border-teal-600 px-4 py-2 text-sm font-medium text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 transition"
              >
                ثبت نام
              </Link>

              <Link
                href="/login"
                className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 transition"
              >
                ورود
              </Link>

              {/* Mobile menu icon */}
              <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden rounded-md p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
          <Drawerdata />
        </Drawer>
      </Disclosure>
    </header>
  )
}
