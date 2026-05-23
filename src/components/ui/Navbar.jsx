import React, { useState } from 'react'
import { assets } from '../../assets/assets';
import { Magnifier, ShoppingCart, Bars } from "@gravity-ui/icons";
import { Badge, Button } from "@heroui/react";

const Navbar = () => {
  const [menu, setMenu] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMenuClick = (menuName) => {
    setMenu(menuName)
    setIsMobileMenuOpen(false) // Close mobile menu after clicking
  }

  const navLinks = [
    { name: "Home", href: "/", key: "home" },
    { name: "Menu", href: "#menu", key: "menu" },
    { name: "Blogs", href: "#blogs", key: "blogs" },
    { name: "Contact", href: "/contact", key: "contact" }
  ]

  return (
    <div className="bg-[#fffcf7]">
      <div className="container mx-auto px-4 py-5">
        {/* Desktop and Mobile Header */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/">
            <img src={assets.logo} alt="Logo" className="w-[100px] sm:w-[130px]" />
          </a>

          {/* Desktop Navigation Menu */}
          <ul className="hidden md:flex items-center gap-4 lg:gap-6">
            {navLinks.map((link) => (
              <li key={link.key} onClick={() => handleMenuClick(link.key)}>
                <a
                  href={link.href}
                  className={`${
                    menu === link.key
                      ? "text-black font-semibold text-[14px] lg:text-[16px] border-b-2 border-[#f5bf5b]"
                      : "text-black font-semibold text-[14px] lg:text-[16px] hover:text-[#f5bf5b] transition-colors"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Icons and Sign In Button */}
          <ul className="hidden md:flex gap-3 lg:gap-4 items-center">
            <li>
              <Magnifier className="cursor-pointer w-5 h-5 lg:w-6 lg:h-6 hover:text-[#f5bf5b] transition-colors" />
            </li>
            <li>
              <ShoppingCart className="cursor-pointer w-5 h-5 lg:w-6 lg:h-6 hover:text-[#f5bf5b] transition-colors" />
            </li>
            <li>
              <Button className="bg-[#f5bf5b] text-[#241d1d] text-sm">
                SignIn
              </Button>
            </li>
          </ul>

          {/* Mobile Icons and Hamburger Menu */}
          <div className="md:hidden flex gap-2 sm:gap-3 items-center">
            <Magnifier className="cursor-pointer w-5 h-5 hover:text-[#f5bf5b] transition-colors" />
            <ShoppingCart className="cursor-pointer w-5 h-5 hover:text-[#f5bf5b] transition-colors" />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 hover:bg-[#f5bf5b] hover:bg-opacity-20 rounded transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <span className="text-2xl font-bold">×</span>
              ) : (
                <Bars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-[#f5bf5b] border-opacity-30">
            <ul className="flex flex-col gap-3 mt-4">
              {navLinks.map((link) => (
                <li
                  key={link.key}
                  onClick={() => handleMenuClick(link.key)}
                  className="py-2"
                >
                  <a
                    href={link.href}
                    className={`${
                      menu === link.key
                        ? "text-black font-semibold text-[16px] border-b-2 border-[#f5bf5b] pb-1"
                        : "text-black font-semibold text-[16px] hover:text-[#f5bf5b] transition-colors"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button className="w-full bg-[#f5bf5b] text-[#241d1d]">
                  SignIn
                </Button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar
