import type { ComponentPropsWithRef } from "react";

export type TextAreaProps = Omit<ComponentPropsWithRef<"textarea">, "children" | "dangerouslySetInnerHTML">;

export const TextArea = ({
  rows = 3,
  className = "",
  ...props
}: TextAreaProps) => (
  <textarea
    {...props}
    rows={rows}
    className={`w-[499.5px] min-h-[56px] rounded-[8px] px-[16px] py-[14px] bg-[#FAFBFF] border border-[#CAD5E2] text-[#45556C] font-inter text-[16px] leading-[140%] outline-none focus-visible:outline-[#C20FB5] resize-none ${className}`}
  />
);
