import SkeletonImage from "../../Components/SkeletonImage";
import { Rocket } from "lucide-react";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { IoIosSunny, IoMdLogOut } from "react-icons/io";
import { LuMoonStar } from "react-icons/lu";
import { NavLink } from "react-router";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { toast } from "react-toastify";
import { MdDashboard } from "react-icons/md";
const Navbar = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const { user, logOut, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  const handelLogOut = () => {
    logOut()
      .then(() => {
        setUser(null);
        navigate("/login");
        toast.success("Logged out successfully!");
      })
      .catch((error) => {
        console.log(error.message);
        toast.error("Logout failed!");
      });
  };

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-[#21BEDA] font-semibold" : ""
          }
        >
          Home
        </NavLink>
      </li>
      {
        user?.email &&  <li>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "text-[#21BEDA] font-semibold" : ""
          }
        >
          Products
        </NavLink>
      </li>
     }
      <li>
        <NavLink
          to="/guide"
          className={({ isActive }) =>
            isActive ? "text-[#21BEDA] font-semibold" : ""
          }
        >
          Guides
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-[#21BEDA] font-semibold" : ""
          }
        >
          Contact
        </NavLink>
      </li>
      {
        user?.email && <li>
        <NavLink
          to="/blog"
          className={({ isActive }) =>
            isActive ? "text-[#21BEDA] font-semibold" : ""
          }
        >
          Blog
        </NavLink>
      </li>
      }
    </>
  );

  return (
  
      
       <div
      className={` shadow-sm fixed top-0 left-0 right-0 z-50 px-2 sm:px-6 ${
        theme === "dark" ? "bg-[#1e2939] text-white" : "bg-[#101960] text-white"
      }`}
    >
    
        
      <nav aria-label="Primary">
        

         <div className="navbar h-16 p-0 max-w-[1536px] mx-auto">
        

         <div className="navbar-start w-auto lg:w-1/2">
        {/* Mobile Dropdown Menu */}
        <div className="dropdown">
          <button type="button" aria-label="Site menu" className="btn px-2 btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 text-base-content rounded-box w-52"
          >
            {navLinks}
          </ul>
        </div>
        <Link to="/" className="flex items-center gap-2 text-lg sm:text-xl font-semibold tracking-tight">
          <Rocket className="text-[#21BEDA] hidden sm:block" /> Launchly
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navLinks}</ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end ml-auto gap-2">
        <button
          aria-label="Toggle color theme" onClick={toggleTheme}
          className="btn btn-circle btn-sm bg-white/10 border-0 text-white  dark:bg-gray-800 dark:text-yellow-300 dark:hover:bg-[#21BEDA] transition"
        >
          {theme === "light" ? (
            <LuMoonStar size={20} />
          ) : (
            <IoIosSunny size={22} />
          )}
        </button>
        {user ? (
          <div className="dropdown dropdown-end">
            <button type="button" aria-label="Account menu"
              className="btn   btn-ghost btn-circle avatar"
            >
              <div className="size-10 overflow-hidden rounded-full">
                <SkeletonImage className="size-full object-cover" alt="" src={user?.photoURL} />
              </div>
            </button>
<ul
  tabIndex={0}
  className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 text-base-content rounded-box w-52"
>
  <li className="dark:text-[#21BEDA]">
    <span>
                  
                    {user?.displayName}
    </span>
  </li>

  <li>
    <Link
      to="/dashboard"
      className="cursor-pointer  flex items-center gap-2 font-semibold transition-colors duration-200 rounded-md px-2 py-1"
    >
      <MdDashboard className="text-lg" /> Dashboard
    </Link>
  </li>

  <li>
    <button
      onClick={handelLogOut}
      className="w-full text-left flex items-center gap-2 cursor-pointer  font-semibold transition-colors duration-200 rounded-md px-2 py-1"
    >
      <IoMdLogOut className="text-lg" /> Logout
    </button>
  </li>
</ul>

          </div>
        ) : (
          <Link to="/login" className="rounded-lg bg-[#21BEDA] px-3 py-2 text-sm font-semibold text-[#101960] hover:bg-cyan-300 whitespace-nowrap">Sign In</Link>
        )}
      </div>
    
      </div>
      
     </nav>


    </div>
   
  );
};

export default Navbar;
