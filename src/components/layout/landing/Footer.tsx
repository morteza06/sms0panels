'use client'

import { FaTelegramPlane, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MapPinIcon, EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline"

export default function Footer() {
  return (
    <footer className="bg-indigo-600 dark:bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-3">

        {/* About */}
        <div>
          <h3 className="font-bold text-lg mb-4">SMS Panel</h3>
          <p className="text-gray-200 dark:text-gray-300">
            ساده‌ترین و سریع‌ترین پنل مدیریت پیامک برای کسب‌وکارها.
          </p>
          <div className="flex gap-4 mt-4 text-white">
            <a href="#" className="hover:text-gray-300"><FaTelegramPlane size={20} /></a>
            <a href="#" className="hover:text-gray-300"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-gray-300"><FaLinkedin size={20} /></a>
            <a href="#" className="hover:text-gray-300"><FaTwitter size={20} /></a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold text-lg mb-4">لینک‌های مفید</h3>
          <ul className="space-y-2 text-gray-100 dark:text-gray-300">
            <li><a href="#features" className="hover:text-gray-300 transition">ویژگی‌ها</a></li>
            <li><a href="#contact" className="hover:text-gray-300 transition">تماس با ما</a></li>
            <li><a href="#pricing" className="hover:text-gray-300 transition">قیمت‌ها</a></li>
            <li><a href="#" className="hover:text-gray-300 transition">حریم خصوصی</a></li>
            <li><a href="#" className="hover:text-gray-300 transition">قوانین</a></li>
          </ul>
        </div>

        {/* Contact */}
<div className="space-y-3 text-gray-200 dark:text-gray-300">
      
      {/* Address */}
      <div className="flex items-center gap-2">
        <MapPinIcon className="w-5 h-5 text-teal-500 shrink-0" />
        <span>ایران، تهران، اسلامشهر، خیابان شهید صدوقی، کوچه کاج 2، پلاک 11، واحد 3</span>
      </div>

      {/* Email */}
      <div className="flex items-center gap-2">
        <EnvelopeIcon className="w-5 h-5 text-teal-500 shrink-0" />
        <a href="mailto:sms@aidinparsian.ir" className="hover:text-teal-400 transition">
          sms@aidinparsian.ir
        </a>
      </div>

      {/* Phone */}
      <div className="flex items-center gap-2">
        <PhoneIcon className="w-5 h-5 text-teal-500 shrink-0" />
        <span>02156366029 - 02153690105</span>
      </div>

    </div>

      </div>

      {/* Copyright */}
      <div className="mt-12 border-t border-indigo-500 pt-6 text-center text-gray-300 text-sm flex flex-col gap-2">
        <span>کليه حقوق و محتوای اين سایت متعلق به شرکت فنی مهندسی نرم افزار آیدین پارسیان می‌باشد</span>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-white transition">حریم‌خصوصی</a>
          <a href="#" className="hover:text-white transition">قوانین</a>
        </div>
      </div>
    </footer>
  )
}
