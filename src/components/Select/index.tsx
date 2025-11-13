import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "../Icon";

interface Option {
  label: string;
  value: string | number;
}

interface CustomSelectProps {
  options: Option[];
  value: string | number | null;
  onChange: (value: string | number) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const CustomSelect = ({
  options,
  value,
  onChange,
  placeholder = "Selecione...",
  disabled = false,
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val: string | number) => {
    onChange(val);
    setIsOpen(false);
  };

  const selectedLabel = options.find((o) => o.value == value)?.label;
  // Definição das cores baseadas no estado
  const baseClasses = `
    w-[197px] h-[56px] px-[16px] flex justify-between items-center
    rounded-[8px] cursor-pointer select-none transition-all
  `;

  const colorClasses = disabled
    ? "bg-[#FAFBFF] text-[#A0AEC0] cursor-not-allowed"
    : value === null
      ? "bg-[#FAFBFF] text-[#738196]" // estado inicial: cinza
      : "bg-[#FFE8FB] text-[#C20FB5]"; // quando selecionado: rosa

  const ringClasses = !disabled && isOpen ? "ring-2 ring-[#C20FB5]" : "";

  const borderClasses =
  !disabled && value === null ? "border border-[#CAD5E2]" : "";

  const hoverClasses =
  !disabled ? "hover:border hover:border-[#C20FB5] hover:bg-[#FAFBFF]" : "";

  return (
    <div className="relative" ref={selectRef}>
      {/* Select principal */}
<div
  onClick={() => !disabled && setIsOpen(!isOpen)}
  className={`${baseClasses} ${colorClasses} ${ringClasses} ${borderClasses} ${hoverClasses}`}
>
        <span className="font-inter text-[16px] leading-[140%]">
          {selectedLabel ?? placeholder}
        </span>
        <ChevronDown
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          width={20}
          height={20}
        />
      </div>

      {/* Dropdown */}
      {isOpen && (
        <ul className="absolute mt-[4px] w-[197px] bg-[#FAFBFF] rounded-[8px] shadow-md z-50">
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className={`
                px-[16px] py-[12px] text-[16px] font-inter leading-[140%] cursor-pointer
                hover:bg-[#FFE8FB] hover:text-[#C20FB5]
                ${option.value == value ? "bg-[#FFE8FB] text-[#C20FB5]" : "text-[#738196]"}
              `}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
