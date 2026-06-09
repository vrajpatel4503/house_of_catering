import { IconType } from "react-icons";

export interface ServiceCardProps {
  id: number;
  icon: IconType;
  heading: string;
  desc: string;
  subHead: string;
}