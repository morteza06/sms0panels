"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createUserSchema } from "../schemas/user.schema"
import { CreateUserDto } from "../types"
import { useCreateUser } from "../hooks/useCreateUser"


export function CreateUserForm() {
  const { mutate, isPending, error, isSuccess } = useCreateUser()

  const form = useForm<CreateUserDto>({
  resolver: zodResolver(createUserSchema),
  defaultValues: {
    acceptTerms: false, // ⬅️ مهم
        },
    })

  const onSubmit = (data: CreateUserDto) => {
        mutate(data, {
        onSuccess: () => {
        alert("ثبت‌نام موفق"); // یا redirect
        },
        onError: (err: any) => {
        alert("خطا: " + err.message)
        },
    })
  }

  return (
    
<form
  onSubmit={form.handleSubmit(onSubmit)}
  className="mx-auto max-w-md space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900 mt-5"
>
  <h2 className="text-center text-lg font-semibold text-gray-900 dark:text-white">
    ثبت‌نام کاربر
  </h2>

  {/* input wrapper */}
  {[
    { label: "نام", name: "name" },
    { label: "نام خانوادگی", name: "lastName" },
    { label: "موبایل", name: "mobile" },
    { label: "کد ملی", name: "nId" },
  ].map((field) => (
    <div key={field.name} className="bg-white dark:bg-gray-800 text-black dark:text-white">
      <label className="mb-1 block text-sm text-gray-700 dark:text-gray-300">
        {field.label}
      </label>
      <input
        {...form.register(field.name as any)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"

      />
    </div>
  ))}

  {/* password */}
  <div>
    <label className="mb-1 block text-sm text-gray-700 dark:text-gray-300">
      رمز عبور
    </label>
    <input
      type="password"
      {...form.register("password")}
     className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
    />
  </div>

  <div>
    <label className="mb-1 block text-sm text-gray-700 dark:text-gray-300">
      تکرار رمز عبور
    </label>
    <input
      type="password"
      {...form.register("confirmPassword")}
      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
    />
    {form.formState.errors.confirmPassword && (
      <p className="mt-1 text-xs text-red-600">
        {form.formState.errors.confirmPassword.message}
      </p>
    )}
  </div>

  {/* terms */}
  <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
    <input
      type="checkbox"
      {...form.register("acceptTerms")}
      className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
    />
    قوانین و شرایط را می‌پذیرم
  </label>

  {/* submit */}
  <button
    type="submit"
    disabled={isPending}
    className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
  >
    {isPending ? "در حال ثبت‌نام..." : "ثبت‌نام"}
  </button>

  {/* feedback */}
  {error && (
    <p className="text-center text-sm text-red-600">
      خطا در ثبت‌نام
    </p>
  )}
  {isSuccess && (
    <p className="text-center text-sm text-green-600">
      ثبت‌نام با موفقیت انجام شد
    </p>
  )}
</form>

 

  )
}
