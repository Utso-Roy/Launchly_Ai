import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { Rocket } from "lucide-react";
import { AuthContext } from '../../AuthProvider/AuthProvider';
import Container from '../../Container/Container';
const Footer = () => {
const {user} =useContext(AuthContext)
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
           user?.email && <li>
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
  </>
);


  return (
    <footer className="bg-[#101960] dark:bg-[#1e2939]  text-white py-10 ">
      <Container>
        
         <div className=" grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

        {/* Logo / Name */}
        <div>
           <Link to="/" className="inline-flex items-center gap-2 text-xl font-semibold mb-3">
            <Rocket className="text-[#21BEDA]" /> Launchly
          </Link>
          <p className="text-sm text-gray-300">
            Discover and share the latest tech products.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            {navLinks}
           
            <li>
              <Link to="/contact" className="hover:text-[#21BEDA] transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Call to Action */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Stay Updated</h3>
          <button className="bg-[#21BEDA] cursor-pointer hover:bg-cyan-400 transition text-[#101960] font-semibold px-4  py-2 rounded-lg text-sm">
            Subscribe Now
          </button>
        </div>
      </div>

      <div className="mt-10 text-center border-t border-gray-700 pt-4 text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Launchly. All rights reserved.
      </div>
     </Container>
    </footer>
  );
};

export default Footer;
