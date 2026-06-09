import Image from "next/image";
import Button from "../common/button/Button";

import hero from "../../../public/hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative max-w-336 mt-5 mx-auto h-164 flex items-center flex-col justify-center">
      {/* Background Image */}
      <Image
        src={hero}
        alt="Hero Background"
        fill
        priority
        className="object-cover -z-50 "
      />

      <div className="absolute inset-0 bg-black/80 -z-10" />

      {/* Content */}
      <div className="h-97 w-177 mt-20 text-center text-white">
        {/* Heading */}
        <div className="">
          <h1 className="text-75-bold text-left text-white px-4 ">
            Luxury Catering <br />
            <span className="block ml-78 mt-2 text-65-regular text-yellow">
              Reimagined.
            </span>
          </h1>
        </div>

        <div className="mt-15 mx-auto text-center">
          <p className="text-18-medium text-white">
            Bespoke culinary experiences for weddings, corporate events &
            <br />
            <span className="text-18-bold">
              destination celebrations across India and UAE. Trusted by the PMO
              and
            </span>
            <br />
            India&apos;s finest hosts.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-14 flex items-center justify-center gap-4">
          <Button text="Book Your Event" variant="light" className="cursor-pointer hover:bg-yellow hover:scale-105 transition" />
          <Button
            text="our service"
            variant="grayBorder"
            className="cursor-pointer hover:border-white hover:text-white hover:scale-105 transition"
          />
        </div>
      </div>
      {/* Stats */}
      <div className="mt-20 flex items-center justify-between w-150 h-17 mx-12 gap-8 text-center">
        <div>
          <h2 className="text-31-regular text-yellow">500+</h2>
          <p className="text-15-medium text-white">Events Organized</p>
        </div>

        <div>
          <h2 className="text-31-regular text-yellow">3</h2>
          <p className="text-15-medium text-white">Years Experience</p>
        </div>

        <div>
          <h2 className="text-31-regular text-yellow">10<span className="text-yellow text-4xl">K</span></h2>
          <p className="text-15-medium text-white">Client Satisfaction</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
