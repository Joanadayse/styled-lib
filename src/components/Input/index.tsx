import type { ComponentPropsWithRef } from "react";

export type InputProps = Omit<ComponentPropsWithRef<"input">, "children" | "dangerouslySetInnerHTML">;

export const Input = ({
  type = 'text',
  className = '',
  ...props
}: InputProps) => (
  <input
    {...props}
    type={type}
    className={`w-[499.5px] h-[56px] rounded-[8px] px-[16px] bg-[#FAFBFF] border border-[#CAD5E2] text-[#45556C] font-inter text-[16px] leading-[140%] outline-none focus-visible:outline-[#C20FB5] ${className}`}
  />
);
