import React from "react";
import logo from "../assets/logo.png";
import profileIcon from "../assets/profile.png";

const Header = () => {
  return (
    <header className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-400 to-purple-500 text-white shadow-lg">
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="w-14 h-14 mr-2 rounded-full" />
        <h1 className="text-xl font-bold">Tnc College</h1>
      </div>

      <div className="flex items-center">
        <img
          src={profileIcon}
          alt="Profile"
          className="w-12 h-12 rounded-full cursor-pointer hover:scale-110 transition-transform duration-300"
        />
      </div>
    </header>
  );
};

export default Header;
