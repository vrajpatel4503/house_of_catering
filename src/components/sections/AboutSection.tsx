import React from "react";
import Image from "next/image";

import { achievements } from "@/constant/achievements";
import owner from "../../../public/ownerImage.png";

const AboutSection = () => {
  return (
    <section className="my-23 mx-auto mr-42 h-183 w-297">
      <div className="flex items-start">
        {/* LEFT SIDE - IMAGE */}
        <div className="h-183 w-133">
          <div>
            <Image src={owner} alt="owner" className="w-133 h-[502.04px]" />

            {/* Quote */}
            <div className="w-133 h-49">
              <p className="h-33 mt-8 text-black text-18-italic">
                “ Catering, to me, has never been just food. It’s about emotion
                - the feeling you get when a dish reminds you of home, or when a
                celebration becomes unforgettable because every detail felt just
                right. When I started House of Catering, my vision was simple:
                to build a brand that treats each event not as a booking but as
                a canvas. “
              </p>

              <p className="text-right mt-6 text-24-regular">
                ~ Karan <span className="text-orange">Dutta</span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - TEXT */}
        <div className="ml-28 w-135 h-131 ">
          <div className=" w-105 h-35 mt-2 ">
            <h2 className="text-37-bold flex items-center gap-3">
              <span className="w-12 border border-black"></span>

              <span className="text-13-regular-infnut uppercase">About us</span>
            </h2>

            <p className=" text-brown mt-10 text-37-bold w-105 h-[90]">
              Crafting Moments That
              <span className="text-red"> Last a Lifetime</span>
            </p>
          </div>
          <div className="mt-5 w-135 h-88">
            <p className="text-16-medium text-black">
              House of Catering was born from a belief — good food brings
              everyone together. Based in Ahmedabad, Gujarat, we have grown into
              one of India’s most trusted luxury catering brands, serving guests
              from Mussoorie to Abu Dhabi.
            </p>

            <p className="text-16-medium text-black mt-5">
              Every menu is a reflection of the occassion: globally inspired,
              seasonally crafted, and personalised to perfection. From intimate
              sit- down dinners to grand wedding feasts, we create edible
              experiences that your guests talk about for years.
            </p>

            <div className="mt-7 w-115">
              <div className="flex flex-col">
                {achievements.map((item) => (
                  <div key={item.id} className="flex items-start gap-x-3 mb-2">
                    <item.icon className="text-red shrink-0 mt-1" />

                    <p className="text-16-medium text-black">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
