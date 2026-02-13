"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
}
  from "./ui/resizable-navbar";
import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";

export default function NavbarDemo() {
  const navItems = [
    {
      name: "Home",
      link: "#features",
    },
    {
      name: "About",
      link: "#pricing",
    },
    {
      name: "Destinations",
      link: "#destinations",
    },
    {
      name: "Offers",
      link: "#offers",
    },
    {
      name: "Bookings",
      link: "#bookings",
    },
    {
      name: "Contact",
      link: "#contact",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full mt-2 ">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:flex items-center">
              <IconSearch className="absolute left-3 w-4 h-4 text-neutral-500 dark:text-neutral-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 w-48 text-sm bg-neutral-100 dark:bg-neutral-900 border-none rounded-full focus:ring-1 focus:ring-neutral-300 dark:focus:ring-neutral-700 outline-none transition-all duration-300 focus:w-64"
              />
            </div>
            {/* <NavbarButton variant="secondary">Login</NavbarButton> */}
            <NavbarButton variant="primary">Login</NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
            <div className="relative w-full mb-2">
              <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 dark:text-neutral-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-neutral-100 dark:bg-neutral-900 border-none rounded-lg focus:ring-1 focus:ring-neutral-300 dark:focus:ring-neutral-700 outline-none"
              />
            </div>
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300">
                <span className="block">{item.name}</span>
              </a>
            ))}
            <div className="flex w-full flex-col gap-4">
              {/* <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full">
                Login
              </NavbarButton> */}
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full">
                Book a call
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}

