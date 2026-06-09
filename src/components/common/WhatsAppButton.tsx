import { IoLogoWhatsapp } from "react-icons/io5";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed 
        bottom-6 
        right-6 
        z-50
        flex 
        items-center 
        justify-center
        w-15 
        h-15
        rounded-full
        bg-[#22FF29]
        text-white
        shadow-lg
        hover:scale-110
        transition-all
        duration-300
      "
    >
      <IoLogoWhatsapp size={32} />
    </a>
  );
};

export default WhatsAppButton;
