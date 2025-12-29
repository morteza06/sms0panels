'use client'

import {
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid"

interface NavigationItem {
    group:number;
    item:string;
    state:boolean;
}

const navigation: NavigationItem[] = [
    {group:1, item:"یک ماهه", state:true},
    {group:1, item:"ارسال سریع", state:true},
    {group:1, item:"بدون محدودیت تعداد شماره های مقصد", state:true},
    {group:1, item:"تحویل آنی", state:true},
    {group:1, item:"ارسال گروهی و تکی", state:true},
    {group:1, item:"تعرفه هر پیامک:  ۱۷۹ ریال", state:true},
    {group:1, item:"پشتیبانی", state:false},

    {group:2, item:"دو ماهه", state:true},
    {group:2, item:"ارسال سریع", state:true},
    {group:2, item:"بدون محدودیت تعداد شماره های مقصد", state:true},
    {group:2, item:"تحویل آنی", state:true},
    {group:2, item:"ارسال گروهی و تکی", state:true},
    {group:2, item:"تعرفه هر پیامک: ۱۶۹ ریال", state:true},
    {group:2, item:"پشتیبانی", state:false},
    
    {group:3, item:"سه ماهه", state:true},
    {group:3, item:"ارسال سریع", state:true},
    {group:3, item:"بدون محدودیت تعداد شماره های مقصد", state:true},
    {group:3, item:"تحویل آنی", state:true},
    {group:3, item:"ارسال گروهی و تکی", state:true},
    {group:3, item:"تعرفه هر پیامک: ۱۵۹ ریال", state:true},
    {group:3, item:"پشتیبانی", state:true},

]

export default function PricingCards(){
    const groups = [1, 2, 3]
    
    return (
        <section className="grid gap-6 md:grid-cols-3" id="pricing">
           {/* <>
            <small>تعرفه</small>
            <h3 className="mt-4 mb-30 text-2xl font-extrabold text-indigo-700">
                بسته های ویژه و مقرون به صرفه
            </h3> 
           
           </> */}
          
            
            {groups.map((group) => {
                const items = navigation.filter(i => i.group === group)

                const title = items[0]?.item
                const price = items.find(i =>
                i.item.includes("تعرفه")
                )?.item

                return (
                <div
                    key={group}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-md transition hover:shadow-xl hover:-translate-y-1"
                >
                    <h3 className="text-xl font-extrabold tracking-tight">عنوان </h3>
                    {/* Header */}
                    <div className="mb-6 text-center">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        {price}
                    </p>

                    <div className="mt-4 text-3xl font-black text-indigo-600">
                        {group === 1 && "۱۰٬۰۰۰ پیامک"}
                        {group === 2 && "۵۰٬۰۰۰ پیامک"}
                        {group === 3 && "۱۰۰٬۰۰۰ پیامک"}
                    </div>
                    <div className="mt-4 text-2xl font-extrabold text-indigo-600">
                        {group === 1 && "۱۷۹٬۰۰۰ تومان "}
                        {group === 2 && "۸۴۵٬۰۰۰ تومان"}
                        {group === 3 && "۱٬۵۹۰٬۰۰۰ تومان"}
                    </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3">
                    {items.slice(1).map((feature, index) => (
                        <li
                        key={index}
                        className="flex items-center gap-3 text-sm"
                        >
                        {feature.state ? (
                            <CheckCircleIcon className="h-5 w-5 text-emerald-500" />
                        ) : (
                            <XCircleIcon className="h-5 w-5 text-rose-500" />
                        )}

                        <span
                            className={
                            feature.state
                                ? "text-slate-700 dark:text-slate-200"
                                : "text-slate-400 line-through"
                            }
                        >
                            {feature.item}
                        </span>
                        </li>
                    ))}
                    </ul>
                    {/* Seperate */}
                    <div className="my-6 h-px bg-slate-200 dark:bg-slate-700" />
                    {/* Action */}
                    <button
                    className="mt-6 w-full rounded-xl py-3 text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    >
                    انتخاب بسته
                    </button>
                </div>
                )
            })}
        </section>
  )
}
    
