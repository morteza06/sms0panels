"use client"

import { UserPlusIcon, ArrowLeftIcon, ArrowRightEndOnRectangleIcon } from "@heroicons/react/24/outline"

const steps = [
  {
    id: 1,
    title: "ثبت نام کنید",
    description:
      "جهت استفاده از امکانات سامانه ارسال پیامک آیدین پارسیان ابتدا باید در سایت ثبت نام کنید.",
    icon: UserPlusIcon,
  },
  {
    id: 2,
    title: "وارد شوید",
    description:
      "بعد از ثبت نام، وارد حساب کاربری خود شوید و برای تکمیل فرآیند ثبت نام لازم است اطلاعات حساب کاربریتان را تکمیل کنید.",
    icon: ArrowLeftIcon,
  },
  {
    id: 3,
    title: "استفاده کنید",
    description:
      "حالا میتوانید از تمامی امکانات سامانه پیامکی آیدین پارسیان استفاده کنید.",
    icon: ArrowRightEndOnRectangleIcon,
  },
]

export function UserGuideSteps() {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900" dir="rtl" id="guide">
      {/* عنوان بخش */}
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          راهنمای شروع کار
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          تنها در سه قدم ساده
        </p>
      </div>

      {/* مراحل */}
      <div className="relative max-w-5xl mx-auto">
        {/* خط مرکزی */}
        <div className="absolute top-0 bottom-0 right-1/2 w-px bg-slate-300 dark:bg-slate-700 hidden md:block" />

        <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={step.id}
                className="relative md:flex md:flex-col items-center text-center"
              >
                {/* شماره و دایره */}
                <div className="flex items-center justify-center mb-4 md:mb-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 text-white text-lg font-bold">
                    {step.id}
                  </div>
                </div>

                {/* آیکون */}
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-lg transition">
                  <Icon className="h-12 w-12 text-indigo-600 mx-auto" />

                  {/* عنوان */}
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>

                  {/* توضیح */}
                  <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* خط اتصال برای دسکتاپ */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 right-full w-1/2 h-px bg-slate-300 dark:bg-slate-700" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
