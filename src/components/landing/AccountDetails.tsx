"use client";
import Image from "next/image";
export default function AccountDetails() {
  return (
    <section id="contactdetail" className="py-20">
      <div className="container">
        <div className="flex flex-col max-w-7xl mx-auto px-4 md:grid-cols-2 gap-12 items-center text-center">

          {/* Left Text Content */}
          <>
            <h2 className="text-2xl md:text-4xl font-bold ">
              پنل مدیریت پیامک  
              <span className="text-indigo-600">    قدرتمند </span>
            </h2>
            <p className="mt-4 text-gray-600">
            مدیریت پیامک‌، گزارش‌گیری، کمپین‌ها
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li>✓ داشبورد تحلیلی </li>
              <li>✓ ارسال انبوه</li>
              <li>✓ گزارش اکسل</li>
            </ul>
            <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-md outline outline-offset-2 hover:bg-indigo-500 ">
              مشاهده نسخه آزمایشی
            </button>
          </>

          {/* Right Mockup */}
          <div className="grid grid-cols-1" >
             <Image
             src="/assets/dashboard/Dashboard.svg"
             alt="logo"
              width={600}
              height={300}
              priority
             />
          </div>

        </div>
      </div>
    </section>
  );
}
