"use client";

import { 
  ChatBubbleOvalLeftIcon, 
  ChartBarIcon, 
  UserGroupIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";

const features = [
  {
    title: "ارسال پیامک سریع",
    description: "ارسال انبوه، تکی، هدفمند و زمان‌بندی شده با سرعت بالا.",
    icon: ChatBubbleOvalLeftIcon,
    color: "text-indigo-600",
  },
  {
    title: "گزارش‌های دقیق",
    description: "گزارش لحظه‌ای وضعیت تحویل پیامک‌ها و آمار کمپین‌ها.",
    icon: ChartBarIcon,
    color: "text-indigo-600",
  },
  {
    title: "مدیریت مخاطبین",
    description: "گروه‌بندی مخاطبین، فایل اکسل، تگ‌گذاری و فیلترهای پیشرفته.",
    icon: UserGroupIcon,
    color: "text-indigo-600",
  },
  {
    title: "امنیت بالا",
    description: "امنیت کامل داده‌ها با رمزنگاری و محافظت از اطلاعات کاربران.",
    icon: ShieldCheckIcon,
    color: "text-indigo-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Title */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
            قابلیت‌هایی که یک سیستم <span className="text-indigo-600">پیامکی حرفه‌ای</span> نیاز دارد
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-4">
            هر آنچه برای مدیریت ارتباط با مشتریان نیاز دارید، اینجاست.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article 
                key={index} 
                className="p-6 rounded-2xl shadow-xl hover:shadow-2xl transition bg-white dark:bg-gray-800"
              >
                <Icon className={`w-10 h-10 ${feature.color}`} />
                <h3 className="font-semibold text-lg mt-4 text-gray-900 dark:text-gray-100">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
