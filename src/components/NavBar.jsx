import { useState, useEffect } from "react";
import closeIcon from "../assets/images/icon-close.svg";
import hamburgerIcon from "../assets/images/icon-hamburger.svg";
import CtaBtn from "./CtaBtn.jsx";

export default function Navbar(){
  const [menuOpen, setMenuOpen] = useState(false);
  
  const navLinks = ["Pricing", "Product", "About Us", "Careers", "Community"];
  function toggleMenu(){
    setMenuOpen((prev) => !prev)
  }
  function closeMenu(){
    setMenuOpen(false)
  }

  useEffect(() =>{
    const desktop = window.matchMedia("(min-width: 1024px)")
    const handleDesktopResize = () =>{
      if (desktop.matches) setMenuOpen(false)
    }

    desktop.addEventListener("change", handleDesktopResize);
    return () => desktop.removeEventListener("change", handleDesktopResize)
  })
  return (
    <nav className={"lg:flex justify-between lg:w-full"}>
      <ul className="hidden lg:flex items-center w-[85%] justify-center gap-6">
        {navLinks.map((link) =>(
          <li key={link} className="">
            <a href="" className="hover:text-gray-400 transition-colors duration-200">{link}</a>
            </li>
        ))}
      </ul>
      <div className="z-20 lg:hidden" onClick={toggleMenu}>
        {menuOpen? 
          <img src={closeIcon} alt="close menu button" />
          :
          <img src={hamburgerIcon} alt="menu button" />
        }
      </div>

      <CtaBtn className="hidden lg:block"/>
      {menuOpen &&  (
        <div className="min-h-screen bg-black/40 w-full z-10 fixed inset-0 lg:hidden" onClick={closeMenu}>
          <div className="bg-white absolute right-6 left-6 top-20 shadow-lg py-6 mt-5 lg:hidden"> 
            <ul className="flex flex-col justify-center items-center gap-5 lg:hidden">
              {navLinks.map((link) =>(
                <li key={link} className="font-bold">
                  <a href="" onClick={closeMenu}>{link}</a>
                  </li>
              ))}
            </ul>
          </div>
        </div>
    )}
    </nav>
  )
}