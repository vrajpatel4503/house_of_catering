import React from "react";
import Image from "next/image";
import Link from "next/link";

import logo from "../../../public/Logo.png";
import { navlinks } from "@/constant/navLinks";
import Button from "../common/button/Button";

const Navbar = () => {
  return (
    <nav className="sticky top-0 left-3 z-50" id="navbar">
      <div className=" mx-auto w-336 rounded-lg bg-navbar px-8 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image src={logo} alt="Logo" className="object-contain h-16 w-44" />
        </Link>

        {/* NavLinks */}
        <ul className="hidden md:flex items-center gap-6">
          {navlinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.path}
                className="underline-animation nav-links text-brown uppercase"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Button */}
        <Button
          text="Book Now"
          variant="outline"
          className="cursor-pointer transition-all duration-300 hover:scale-105"
        />
      </div>
    </nav>
  );
};

export default Navbar;
