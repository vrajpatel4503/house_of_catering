import { ServiceCard } from "../common";
import Image from "next/image";

import leafImage from "../../../public/leafservice.png";
import rightSideService from "../../../public/rightServiceSection.png";
import leftSideService from "../../../public/leftServiceISection.png";

const ServiceSection = () => {
  return (
    <section className="relative w-full bg-brown overflow-hidden">
      {/* Left Image */}
      <Image
        src={leftSideService}
        alt="food"
        width={437}
        height={292}
        className="
          absolute
          left-0
          top-0
          object-cover
        "
      />

      {/* Right Image */}
      <Image
        src={rightSideService}
        alt="food"
        width={590}
        height={500}
        className="
    absolute
    -right-4
    -top-23
    object-cover
  "
      />

      {/* Main Container */}
      <div className="mx-20 px-6 relative z-10">
        {/* Heading Section */}
        <div className="flex flex-col items-center text-center mt-23">
          {/* Top Small Heading */}
          <div className="flex items-center gap-4 mt-2">
            <div className="w-13 h-px bg-white"></div>

            <p className="text-white  uppercase text-13-regular-infnut">
              What We Offer
            </p>

            <div className="w-14 h-[1px] bg-white"></div>
          </div>

          {/* Leaf Image */}
          <div className="mt-14">
            <div className="absolute top-31">
              {/* <Image src={leafImage} alt="leaf" width={51} height={37} /> */}
            </div>

            {/* Main Heading */}
            <h1 className="text-37-bold text-white uppercase">
              Our <span className="text-orange ">Services</span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-18-regular mt-6 text-white">
            Every occasion deserves a culinary experience as unique as the
            people celebrating it.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-17 mb-22">
          <ServiceCard />
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
