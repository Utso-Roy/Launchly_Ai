import SkeletonImage from "../../Components/SkeletonImage";
import React, { useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import {
  FaUserCircle,
  FaPlusCircle,
  FaThList,
  FaChartBar,
  FaUsersCog,
  FaTicketAlt,
  FaUserShield,
  FaUserAlt,
} from "react-icons/fa";
import {
  MdDashboard,
  MdOutlineAdminPanelSettings,
  MdOutlineRateReview,
  MdReport,
  MdMenu,
  MdClose,
} from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { FiLogOut } from "react-icons/fi";
import { ImProfile } from "react-icons/im";

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const { data: userRole = {} } = useQuery({
    queryKey: ["userRole", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await fetch(
        `https://launchlyserverside.vercel.app/users/${user.email}`,
      );
      return res.json();
    },
  });

  const isAdmin = userRole?.role === "admin";
  const isUser = userRole?.role === "user";
  const moderator = userRole?.role === "moderator";

  // Role badge
  const getRoleBadge = () => {
    if (isAdmin)
      return {
        text: "Admin",
        color: "bg-red-500",
        icon: <MdOutlineAdminPanelSettings />,
      };
    if (moderator)
      return {
        text: "Moderator",
        color: "bg-blue-500",
        icon: <FaUserShield />,
      };
    if (isUser)
      return { text: "User", color: "bg-green-500", icon: <FaUserAlt /> };
    return { text: "Guest", color: "bg-gray-500", icon: <FaUserCircle /> };
  };

  const roleBadge = getRoleBadge();

  const menuSections = [
    {
      title: "Products",
      show: isUser,
      items: [
        {
          icon: <ImProfile />,
          label: "My Profile",
          to: "/dashboard/dashboardProfile",
        },
        {
          icon: <FaPlusCircle />,
          label: "Add Product",
          to: "/dashboard/addProduct",
        },
        {
          icon: <FaThList />,
          label: "My Products",
          to: "/dashboard/myProducts",
        },
      ],
    },
    {
      title: "Moderator",
      show: moderator,
      items: [
        {
          icon: <MdOutlineRateReview />,
          label: "Review Queue",
          to: "/dashboard/reviewQueue",
        },
        {
          icon: <MdReport />,
          label: "Reported Contents",
          to: "/dashboard/reportedContents",
        },
      ],
    },
    {
      title: "Administration",
      show: isAdmin,
      items: [
        {
          icon: <FaChartBar />,
          label: "Statistics",
          to: "/dashboard/statistics",
        },
        {
          icon: <FaUsersCog />,
          label: "Manage Users",
          to: "/dashboard/manageUsers",
        },
        {
          icon: <FaTicketAlt />,
          label: "Manage Coupons",
          to: "/dashboard/manageCoupons",
        },
      ],
    },
  ];

  const sidebarContent = (
    <>
      <div className="flex gap-3 items-center p-5 border-b border-gray-200 dark:border-gray-700">
        {user?.photoURL ? <SkeletonImage src={user.photoURL} alt="" className="size-11 rounded-full object-cover" /> : <FaUserCircle size={36} />}
        <div className="min-w-0">
          <p className="font-semibold truncate">{user?.displayName || user?.email}</p>
          <p className="truncate text-xs opacity-75">{user?.email}</p>
          <span className="flex items-center gap-1 mt-1 text-xs text-cyan-800 dark:text-cyan-300">{roleBadge.icon} {roleBadge.text}</span>
        </div>
      </div>
      {/* Navigation */}
      <nav aria-label="Dashboard" className="flex-1 px-4 py-6 overflow-y-auto">
        <NavLink end to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl mb-7">
          <MdDashboard size={19} /> Overview
        </NavLink>
        <div className="space-y-6">
          {menuSections
            .filter((section) => section.show)
            .map((section, idx) => (
              <div key={idx}>
                <h3 className="px-4 mb-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {section.items.map((item, itemIdx) => (
                    <NavLink
                      key={itemIdx}
                      to={item.to}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                          isActive
                            ? "font-semibold"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={`text-lg ${isActive ? "" : "group-hover:scale-110 transition-transform"}`}
                          >
                            {item.icon}
                          </span>
                          <span className="font-medium">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </nav>

      <Link to="/login" className="flex items-center gap-3 px-8 py-5 text-sm border-t border-gray-200 dark:border-gray-700">
        <FiLogOut /> Sign in page
      </Link>
    </>
  );

  return (
    <>
      <button
        aria-expanded={isMobileMenuOpen}
        aria-controls="workspace-menu"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden sticky top-16 z-40 flex items-center gap-2 w-full bg-base-100 px-4 py-3 text-sm font-semibold border-b border-gray-200 dark:border-gray-700"
      >
        {isMobileMenuOpen ? <MdClose size={20} /> : <MdMenu size={20} />} Dashboard
      </button>
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/40 z-30" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      <aside id="workspace-menu" className={`${isMobileMenuOpen ? "flex" : "hidden"} lg:flex flex-col fixed lg:sticky top-[109px] lg:top-16 z-40 w-68 max-w-[90vw] shrink-0 h-[calc(100dvh-109px)] lg:h-[calc(100dvh-64px)] border-r border-gray-200 dark:border-gray-800 text-sm`}>
        {sidebarContent}
      </aside>
    </>
  );
};

export default Sidebar;
