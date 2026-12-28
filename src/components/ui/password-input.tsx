"use client";

import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { IconButton, inputClass } from "./index";

/** A password box with an eye button to show or hide what is typed. */
export function PasswordInput({ className, ...props }: Omit<ComponentProps<"input">, "type">) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <span className="relative block">
      <input {...props} type={shown ? "text" : "password"} className={clsx(inputClass, "pr-12", className)} />
      <IconButton label={shown ? "Hide password" : "Show password"} onClick={() => setShown(!shown)} className="absolute inset-y-0 right-0.5 my-auto">
        <Icon className="size-5" aria-hidden />
      </IconButton>
    </span>
  );
}
