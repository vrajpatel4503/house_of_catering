// Button types
export type ButtonVariant = "outline" | "light" | "primary" | "grayBorder";;

export interface ButtonProps {
  text: string;
  variant: ButtonVariant;
  className?: string;
}
