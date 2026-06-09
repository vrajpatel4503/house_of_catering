import { IconType } from "react-icons";

// NavLink types
export interface NavLink {
  id: number;
  title: string;
  path: string;
}

// achievement type
export interface Achievement {
  id: number;
  icon: IconType;
  title: string;
}

// input filed
export interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  name?: string;
  value?: string;
  className?: string;
}


export interface ContactInfoProps {
  icon: IconType;
  title: string;
  value: string;
}