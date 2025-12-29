'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "../schemas/login.schema"
import { LoginPayload } from "../types/login.types"
import { useLogin } from "../hooks/useLogin"
import { useState } from "react"

export function LoginForm() {
    const { mutate, isPending, error, isSuccess } = useLogin()
    const [showPassword, setShowPassword] = useState(false)

    const form = useForm<LoginPayload>({
        resolver: zodResolver(loginSchema),
    })

    const onSubmit = (data: LoginPayload) => {
        console.log("FORM DATA:", data)
        mutate(data)
    }

    return (
        <form 
            onSubmit={form.handleSubmit(onSubmit)} 
            className="mx-auto max-w-md space-y-6 rounded-lg border border-gray-300 bg-gray-50 dark:bg-gray-900 dark:border-gray-700 p-6 shadow-lg mb-2"
        >
            <div className="bg-white dark:bg-gray-800 text-black dark:text-white">
                <label htmlFor="username" className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                    نام کاربری
                </label>            
                <input 
                    id="username"
                    placeholder="نام کاربری"
                    {...form.register("userName")}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />   
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                    رمز عبور
                </label>
                <div className="relative bg-white dark:bg-gray-800 text-black dark:text-white">
                    <input 
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="رمز عبور"
                        {...form.register("password")}
                        className="mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    />
                    <button 
                        type="button" 
                        className="absolute inset-y-0 right-3 flex items-center text-gray-400 dark:text-gray-300"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </button>
                </div>
            </div>

            <button 
                type="submit" 
                disabled={isPending}
                className={`w-full rounded-lg px-4 py-3 text-white font-medium transition ${
                    isPending 
                        ? "bg-indigo-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                }`}
            >
                {isPending ? "در حال ورود..." : "ورود"}
            </button>

            {error && <p className="text-red-600 dark:text-red-400">خطا در ورود</p>}
            {isSuccess && <p className="text-green-700 dark:text-green-400">ورود موفق</p>}
        </form>
    )
}
