import React from "react";

import { Input, ContactInfo } from "../common";
import { contactData } from "@/constant/ContactData";

const ContactSection = () => {
  return (
    <section className="w-full bg-brown">
      <div className="px-20 py-23 mx-auto">
        {/* Top Heading */}
        <div className="flex flex-col items-center text-center mt-1 ml-1">
          <div className="flex items-center gap-4 pt-1 mb-5">
            <div className="w-14 h-[1px] bg-white"></div>

            <p className="text-white uppercase text-13-regular-infnut">
              Get In Touch
            </p>

            <div className="w-14 h-[1px] bg-white"></div>
          </div>

          <h1 className="text-white mt-5 text-37-bold">
            Plan Your <span className="text-orange">Event</span> With Us
          </h1>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16">
          {/* LEFT SIDE */}
          <div>
            <p className="text-white mb-12 text-18-regular">
              Ready to create an unforgettable experience? Let us know about
              your event and we will craft a bespoke proposal just for you.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-6">
              {contactData.map((item) => (
                <ContactInfo
                  key={item.id}
                  icon={item.icon}
                  title={item.title}
                  value={item.value}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-157 h-107">
            <form className="flex flex-col gap-5">
              <Input
                type="text"
                placeholder="Your Full Name"
                className="h-12 bg-white px-6 text-black"
              />

              <Input
                type="text"
                placeholder="Email Address"
                className="h-12 bg-white text-black px-4"
              />

              <Input
                type="text"
                placeholder="Phone Number"
                className="h-12 bg-white text-black px-4"
              />

              <select className="h-8 w-157 bg-white px-2 text-black outline-none text-14-semibold">
                <option>Select Event Type</option>
                <option>Wedding Event</option>
                <option>Corporate Event</option>
                <option>Destination Event</option>
                <option>Private Dining</option>
              </select>

              <textarea
                placeholder="Tell us about your event — date, guests, vision..."
                className=" h-26 w-157 bg-white px-4 py-4 text-black outline-none resize-none"
              ></textarea>

              <button className="h-12 w-157 bg-[#F2E3C6] text-brown contact-btn">
                SEND ENQUIRY
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
