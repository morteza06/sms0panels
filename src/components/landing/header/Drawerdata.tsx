import React from "react";
import Link from "next/link";

interface NavigationItem {
  name: string;
  href: string;
  current: boolean;
}

  const navigation: NavigationItem[] = [
  { name: 'صفحه اصلی', href: '/', current: true },
  { name: 'مشخصات', href: '#features', current: false },
  { name: 'راهنما', href: '#services', current: false },
  { name: 'بسته های ویژه', href: '#about', current: false },
  { name: 'سوالات متداول', href: '#providers', current: false },
  { name: 'ارتباط با ما', href: '#providers', current: false },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

const Data = () => {
  return (
    <div className="rounded-md max-w-sm w-full mx-auto">
      <div className="flex-1 space-y-4 py-1">
        <div className="sm:block">
          <div className="space-y-1 px-5 pt-2 pb-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={classNames(
                  item.current ? 'text-black hover:opacity-100' : 'hover:text-black hover:opacity-100',
                  'px-2 py-1 text-lg font-normal opacity-75 block'
                )}
                aria-current={item.current ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
            <div className="grid grid-cols-1  mt-10 justify-center ">
              <Link href="/login" className="flex mb-4 items-center justify-center px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/30 transition-colors duration-200">
                ورود کاربر
              </Link>
              <Link href="/register" className="hidden sm:flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium border border-teal-500 text-teal-600 hover:bg-teal-50 transition-colors duration-200">
                ثبت‌نام
              </Link>

            </div>
     
          </div>
        </div>
      </div>
    </div>
  );
}

export default Data;
