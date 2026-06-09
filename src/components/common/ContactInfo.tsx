import { ContactInfoProps } from "@/types/index.types";
import React from "react";

const ContactInfo = ({ icon: Icon, title, value }: ContactInfoProps) => {
  return (
    <div className="flex items-start gap-4 w-108 h-10">
      {/* Icon Box */}
      <div
        className="w-10 h-10 bg-pink rounded-sm mb-5 flex items-center justify-center"
      >
        <Icon className="text-black w-5 h-5" />
      </div>

      {/* Content */}
      <div className="">
        <h3 className="text-orange uppercase text-14-semibold mt-1">{title}</h3>

        <p className="text-white text-13-regular-inter mt-1">{value}</p>
      </div>
    </div>
  );
};

export default ContactInfo;
