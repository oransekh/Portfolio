import React, { useEffect } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { useState } from "react";
const Header = ({ Theme, setTheme }) => {
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    if (Theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", Theme);
  }, [Theme]);

  return (
    <nav className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium">
      <img
        src={Theme === "dark" ? assets.logo_dark : assets.logo}
        className="w-32 sm:w-40"
        alt="logo"
      />

      <ul
        className={`flex cursor-pointer text-gray-700 dark:text-white sm:text-sm ${
          !isOpen ? "max-sm:w-0 overflow-hidden" : "max-sm:w-60 max-sm:pl-10"
        }  max-sm:fixed top-0 right-0 bottom-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-Primary max-sm:text-white max:sm-pt-20 sm:items-center gap-5 transition-all`}
      >
        <img
          src={assets.close_icon}
          onClick={() => setOpen(false)}
          className="w-6 absolute py-5 right-5 sm:hidden"
          alt=""
        />
        <a className="sm:hover:border-b">Home</a>
        <a className="sm:hover:border-b">Sarvices</a>
        <a className="sm:hover:border-b">Our Work</a>
        <a className="sm:hover:border-b">Contact Us</a>
      </ul>

      <div className="flex gap-5 absolute right-15 sm:relative">
        <ThemeToggleBtn Theme={Theme} setTheme={setTheme} />
        <a
          href="#contact"
          className="text-sm max-sm:hidden bg-Primary text-white flex items-center px-6 py-2 rounded-full cursor-pointer transition-all hover:scale-103 gap-2"
        >
          Connect <img src={assets.arrow_icon} width={14} alt="" />
        </a>
      </div>

      <button className="sm:hidden" onClick={() => setOpen(true)}>
        {Theme === "light" ? (
          <img className="w-8 sm:hidden" src={assets.menu_icon} />
        ) : (
          <img src={assets.menu_icon_dark} />
        )}
      </button>
    </nav>
  );
};

export default Header;
