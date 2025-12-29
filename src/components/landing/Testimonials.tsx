'use client'
import { motion } from "framer-motion"

export default function Testimonials() {
  const testimonials = [
    {
      name: "محمد رضایی",
      role: "مدیر بازاریابی",
      message: "پنل پیامکی بسیار ساده و سریع است. ارسال انبوه پیامک‌ها هیچ وقت تا این حد راحت نبوده.",
    },
    {
      name: "سارا احمدی",
      role: "کارشناس فروش",
      message: "با گزارش‌های لحظه‌ای، می‌توانم کمپین‌ها را به بهترین شکل مدیریت کنم.",
    },
    {
      name: "علی موسوی",
      role: "مالک کسب‌وکار",
      message: "محیط کاربری عالی و بدون پیچیدگی. پشتیبانی سریع و دوستانه است.",
    },
  ];

  return (
    <section id="Testimonials" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">
          نظرات کاربران ما
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2 mb-12">
          مشتریان ما درباره تجربه‌شان چه می‌گویند
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.article
              key={idx}
              className="bg-white/50 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-500 flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <p className="text-gray-700 dark:text-gray-200 italic mb-4">“{t.message}”</p>
              <div className="mt-4 text-left">
                <div className="font-semibold text-indigo-600 dark:text-teal-400">{t.name}</div>
                <div className="text-gray-500 dark:text-gray-400 text-sm">{t.role}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
