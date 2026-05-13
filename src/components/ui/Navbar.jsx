import React, { useState } from 'react'
import { assets } from '../../assets/assets';
import { Magnifier, ShoppingCart } from "@gravity-ui/icons";
import {  Badge, Button } from "@heroui/react";

const Navbar = () => {
  const [menu, setMenu] = useState('home')
  return (
    <div className="bg-[#fffcf7] ">
      <div className="container mx-auto py-5 flex items-center justify-between">
        <a href="/">
          <img src={assets.logo} alt="" className="w-[130px]" />
        </a>

        <ul className="flex items-center gap-4">
          <li onClick={() => setMenu("home")}>
            <a
              href="/"
              className={`${menu === "home" ? "text-black font-semibold text-[16px] border-b-2 border-[#f5bf5b]" : "text-black font-semibold text-[16px]"}`}
            >
              Home
            </a>
          </li>
          <li onClick={() => setMenu("menu")}>
            <a
              href=""
              className={`${menu === "menu" ? "text-black font-semibold text-[16px] border-b-2 border-[#f5bf5b]" : "text-black font-semibold text-[16px]"}`}
            >
              Menu
            </a>
          </li>
          <li onClick={() => setMenu("blogs")}>
            <a
              href=""
              className={`${menu === "blogs" ? "text-black font-semibold text-[16px] border-b-2 border-[#f5bf5b]" : "text-black font-semibold text-[16px]"}`}
            >
              Blogs
            </a>
          </li>
          <li onClick={() => setMenu("contact")}>
            <a
              href=""
              className={`${menu === "contact" ? "text-black font-semibold text-[16px] border-b-2 border-[#f5bf5b]" : "text-black font-semibold text-[16px]"}`}
            >
              Contact
            </a>
          </li>
        </ul>

        <ul className="flex gap-3 items-center">
          <li>
            {" "}
            <Magnifier className="cursor-pointer" />
          </li>
          <li>
            <ShoppingCart className="cursor-pointer" />{" "}
          </li>
          <li>
            <Button className={"bg-[#f5bf5b] text-[#241d1d]"}>SignIn</Button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar
