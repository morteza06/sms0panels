'use client'
import Image from "next/image";

export default function Hero() {
  return (
    <section id="Hero" className="py-20">
      <div className="container text-center"> 
          <h4 className="text-center sm:text-4xl md:text-5xl font-extrabold leading-tight lg:text-5xl" >
              سامانه پیامکی آیدین پارسیان
          </h4>
          {/* Text */}
          <div className="max-w-7xl mx-auto px-4 text-center mt-8">
                <h4>
                    ارسال انبوه پیامک،دریافت پیامک ، امکان استفاده برای تمامی افراد
                </h4>
          </div>
          <span className="grid grid-cols-1 justify-self-end">
            <Image 
              src="/assets/hero/net.svg" 
              alt="hero"
              height={600}
              width={400}
              className=""
            />
          </span>
            <br />
          <h5 className="md:text-5xl font-bold leading-tight">
            <span className="mt-4 text-lg md:text-xl text-gray-600"> سریع، مطمئن، بدون محدودیت</span>
          </h5>
          <div className="transition-colors duration-500 sm:text-2xl lg:text-5xl font-extrabold leading-tight text-center">
            <p className="text-gray-800 text-3xl">
              ساده‌ترین راه برای مدیریت پیامک، کمپین‌های تبلیغاتی و ارتباط با مشتریان.
            </p>
            <div className="sm:flex-row py-3 justify-center md:justify-start">
              <button className="px-2 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded transition text-3xl ml-6">
                شروع کنید
              </button>
              <button className="px-2 py-2 bg-blue-400 rounded hover:bg-blue-500 transition text-3xl">
                نسخه آزمایشی 
              </button>
            </div>
            <h5 className="text-3xl font-bold text-indigo-600 box-decoration-clone bg-radial py-20 ">ارسال پیامک آسان و سریع</h5>
              <p className="text-lg mb-8 text-gray-700">با سامانه ما پیامک‌های شما در کوتاه‌ترین زمان به مقصد می‌رسند.</p>
             
          </div>  
      </div>
    </section>
  );
}
