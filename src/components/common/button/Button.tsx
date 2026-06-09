import { ButtonProps } from "./button.types";
import React from "react";

const Button = ({ text, variant, className }: ButtonProps) => {
  const baseStyles = "rounded-[4px] transition-all duration-300 uppercase";

  const variants = {
    outline:
      "border-2 border-brown text-brown px-[18px] py-[12px] text-15-semiBold",

    light: "bg-white text-black px-[20px] py-[12px] text-15-semiBold",

    primary: "bg-brown text-[#FF6347] w-[630px] h-[48px] text-15-semiBold",

    grayBorder:
      "border-2 border-gray text-gray nav-menu-text px-[20px] py-[12px]",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`}>
      {text}
    </button>
  );
};

export default Button;
