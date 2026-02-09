import { Link } from "react-router-dom";
import { navLinksdata } from "../constants";
import { logo } from "../../src/assets/index";
import { useState } from "react";
import { MdClose } from "react-icons/md";
import { FiMenu } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="w-full h-24 sticky top-0 z-50 mx-auto flex justify-between items-center border-b-[1px] border-b-gray-600 px-4"
         style={{ backgroundColor: '#212428', fontFamily: 'Montserrat, sans-serif' }}>
      {/* Logo */}
      <div>
        <img src={logo} alt="logo" className="w-32" />
      </div>

      {/* Desktop Links */}
      <ul className="hidden sm:flex items-center gap-6 lg:gap-10">
        {navLinksdata.map(({ _id, title, link }) => (
          <li
            key={_id}
            className="text-base font-normal text-gray-400 tracking-wide cursor-pointer duration-300 nav-link"
          >
            <Link
              activeClass="active"
              to={link}
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <span
        onClick={() => setShowMenu(true)}
        className="sm:hidden text-xl bg-black w-10 h-10 inline-flex items-center justify-center rounded-full cursor-pointer"
        style={{ color: '#ff014f' }}
      >
        <FiMenu />
      </span>

      {/* Mobile Sidebar */}
      {showMenu && (
        <div className="fixed top-0 left-0 w-[80%] h-screen bg-gray-900 p-4 z-50 overflow-y-auto scrollbar-hide">
          <div className="flex flex-col gap-8 relative">
            {/* Close Button */}
            <span
              onClick={() => setShowMenu(false)}
              className="absolute top-4 right-4 text-gray-400 duration-300 text-2xl cursor-pointer close-btn"
            >
              <MdClose />
            </span>

            {/* Logo + Description */}
            <div>
              <img className="w-32" src={logo} alt="logo" />
              <p className="text-sm text-gray-400 mt-2">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Earum soluta perspiciatis molestias enim cum repellat, magnam
                exercitationem distinctio aliquid nam.
              </p>
            </div>

            {/* Mobile Links */}
            <ul className="flex flex-col gap-4">
              {navLinksdata.map(({ _id, title, link }) => (
                <li
                  key={_id}
                  className="text-base font-normal text-gray-400 tracking-wide cursor-pointer duration-300 nav-link"
                >
                  <Link
                    onClick={() => setShowMenu(false)}
                    activeClass="active"
                    to={link}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="flex flex-col gap-4">
              <h2 className="text-base uppercase font-titleFont mb-4">
                Find me in
              </h2>
              <div className="flex gap-4">
                <span className="bannerIcon">
                  <FaFacebookF />
                </span>
                <span className="bannerIcon">
                  <FaTwitter />
                </span>
                <span className="bannerIcon">
                  <FaLinkedinIn />
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
