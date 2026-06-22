import type { InputHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type Props = InputHTMLAttributes<HTMLInputElement>

export default function Input({ className, ...props }: Props) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl bg-white/5 px-4 text-sm text-zinc-100",
        "shadow-[0_0_0_1px_rgba(255,255,255,.10)] outline-none transition",
        "placeholder:text-zinc-500 focus:shadow-[0_0_0_1px_rgba(16,185,129,.55),0_0_0_4px_rgba(16,185,129,.18)]",
        className,
      )}
      {...props}
    />
  )
}

