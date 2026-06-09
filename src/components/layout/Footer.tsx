import React from "react";
import Image from "next/image";
import Link from "next/link";

import { contactData, footerContactDetails } from "@/constant/ContactData";

import { GoLinkExternal } from "react-icons/go";

import logo from "../../../public/Logo.png";
import { navlinks } from "@/constant/navLinks";

const Footer = () => {
  return (
    <footer className="w-360 h-98">
      <div className=" mx-auto px-19 pt-16 pb-3">
        {/* TOP FOOTER */}
        <div className="flex justify-between">
          {/* LEFT SECTION */}
          <div className="w-98 h-48">
            <Image
              src={logo}
              alt="House Of Catering Logo"
              className="w-44 h-16"
            />

            <p className="mt-5 text-18-regular-inter text-brown">
              We serve memories, not just food. Luxury catering for weddings,
              corporate events and destination celebrations across India and
              UAE.
            </p>

            <div className="flex items-center gap-2 mt-2 text-[#FF6B4A]">
              <GoLinkExternal size={20} />

              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-18-regular"
              >
                @houseofcatering.in
              </Link>
            </div>
          </div>

          {/* MIDDLE SECTION */}
          <div className="mt-1 ml-14">
            <h2 className="text-21-semibold-inter text-black">Navigation</h2>

            <div className="flex flex-col gap-4 mt-6">
              {navlinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.path}
                  className="text-18-regular-inter text-brown"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="">
            <h2 className="text-21-semibold-inter text-brown">Contact</h2>

            <div className="flex flex-col gap-5 mt-6">
              {footerContactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 text-[#3C1C19]"
                  >
                    <span className="text-orange">
                      <Icon size={18} />
                    </span>

                    <p className="text-18-regular-inter">{item.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* LINE */}
        <div className="w-full h-[1px] bg-[#3C1C19] mt-14"></div>

        {/* BOTTOM FOOTER */}
        <div className="flex items-center justify-between pt-[12.5px]">
          <p className=".text-15-regular-inter text-brown">
            @ 2026 House of Catering. All rights reserved.
          </p>

          <p className="text-14-regular-inter text-brown">
            Ahmedabad · Pan-India · UAE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
