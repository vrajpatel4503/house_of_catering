import { InputProps } from "@/types/index.types";
import React from "react";

const Input = ({
  label,
  type = "text",
  placeholder,
  name,
  value,
  className = "",
}: InputProps) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-white text-sm font-medium">{label}</label>
      )}

      <input
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        className={className}
      />
    </div>
  );
};
export default Input;
