import React from "react";
import assets from "../assets/assets";

const ThemeToggleBtn = ({ Theme, setTheme }) => {
  const handelclick = () => {
    if (Theme === "dark") setTheme("light");
    else {
      setTheme("dark");
    }
  };

  return (
    <button onClick={handelclick}>
      {Theme === "dark" ? (
        <img
          className="size-8.5 p-1.5 rounded-full border border-gray-600"
          src={assets.sun_icon}
          alt="Switch to light mode"
        />
      ) : (
        <img
          className="size-8.5 p-1.5 rounded-full border border-gray-600"
          src={assets.moon_icon}
          alt="Switch to dark mode"
        />
      )}
    </button>
  );
};

export default ThemeToggleBtn;
