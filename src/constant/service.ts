import { LuHeart } from "react-icons/lu";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { LuUtensilsCrossed } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa";
import { HiUserGroup } from "react-icons/hi";
import { ServiceCardProps } from "@/components/common/service/service.types";



export const service: ServiceCardProps[] = [
  {
    id: 1,
    icon: LuHeart,
    heading: "Wedding Catering",
    desc: `From intimate gatherings to grand celebrations, we curate wedding menus that honour traditions while delighting every palate. Full event styling included.`,
    subHead: "STARTING ₹2,000/PERSON",
  },

  {
    id: 2,
    icon: LuBriefcaseBusiness,
    heading: "Corporate Events",
    desc: `Professional, punctual and polished. We handle corporate lunches, gala dinners, product launches and team celebrations with seamless execution.`,
    subHead: "CUSTOM PRICING",
  },

  {
    id: 3,
    icon: CiLocationOn,
    heading: "Destination Events",
    desc: `Take your celebration anywhere. We travel pan-India and internationally — from the Himalayas to the UAE — bringing our signature luxury with us.`,
    subHead: "PAN-INDIA & UAE",
  },

  {
    id: 4,
    icon: LuUtensilsCrossed,
    heading: "Live Cooking Stations",
    desc: `Cheese wheel pasta, sushi platters, Tuscan quesadillas, live chaat — our interactive live stations become the highlight of every event.`,
    subHead: "ADD-ON TO ANY PACKAGE",
  },

  {
    id: 5,
    icon: FaRegStar,
    heading: "Culinary Design & Styling",
    desc: `From floral arrangements to table styling, we design elegant culinary presentations tailored for luxury celebrations.`,
    subHead: "STARTING ₹2,000/PERSON",
  },

  {
    id: 6,
    icon: HiUserGroup,
    heading: "Private Dining",
    desc: `Intimate dinner parties and private celebrations deserve a refined culinary experience crafted exclusively for your guests.`,
    subHead: "STARTING ₹3,000/PERSON",
  },
];