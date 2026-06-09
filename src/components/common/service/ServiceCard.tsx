import React from "react";
import { service } from "@/constant/service";

const ServiceCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-20 gap-y-12 justify-items-center">
      {service.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="bg-white py-6 pl-8 rounded-sm w-99 flex flex-col transition-all duration-300 hover:scale-105"
          >
            <div className="w-83 h-56">
              {/* Icon */}
              <div className="w-10 h-10 bg-pink rounded-sm flex items-center justify-center">
                <Icon className="text-brown w-5 h-5" />
              </div>

              {/* Heading */}
              <h2 className="mt-5 w-84 text-brown text-21-semibold">
                {item.heading}
              </h2>

              {/* Description */}
              <p className="my-5 text-13-regular-inter text-brown">
                {item.desc}
              </p>

              {/* Bottom */}
              <div className="">
                {/* Line */}
                <div className="w-full h-0.5 bg-orange"></div>

                {/* Bottom Text */}
                <p className="text-orange mt-5 text-14-regular tracking-wide">
                  {item.subHead}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServiceCard;
