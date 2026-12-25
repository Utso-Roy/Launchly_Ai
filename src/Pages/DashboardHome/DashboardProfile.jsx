import SkeletonImage from "../../Components/SkeletonImage";
import React, { useContext } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { FaUserShield } from "react-icons/fa";

const DashboardProfile = () => {
  const { user } = useContext(AuthContext);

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
  const moderator = userRole?.role === "moderator";

  return (
    <div className="max-w-4xl">
      {/* Profile Heading */}
      <h1>My profile</h1>

      {/* Profile Content */}
      <div className="panel grid sm:grid-cols-[180px_1fr] gap-7 items-center"
      >
        {/* Profile Image */}
        <div className="flex justify-center items-center">
          <SkeletonImage
            src={user?.photoURL || "https://i.ibb.co/ZVGf7Vn/user.png"}
            alt="User"
            className="w-28 h-28 object-cover rounded-full border-2 border-[#21BEDA] shadow"
          />
        </div>

        {/* User Info */}
        <div className="space-y-2">
          <div>
            <h3 className="text-cyan-800 dark:text-cyan-300 my-2 flex items-center gap-1">
              {isAdmin && (
                <>
                  <MdOutlineAdminPanelSettings className="text-xl" />{" "}
                  <span className="hidden md:inline">Admin User</span>
                </>
              )}
              {moderator && (
                <>
                  <FaUserShield className="text-xl" />{" "}
                  <span className="hidden md:inline">Moderator User</span>
                </>
              )}
            </h3>
            <p className="text-sm text-[#1D2A9D] dark:text-gray-400">Name</p>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-white">
              {user?.displayName || "User Name"}
            </h3>
          </div>

          <div>
            <p className="text-sm text-[#1D2A9D] dark:text-gray-400">Email</p>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-white">
              {user?.email || "user@example.com"}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardProfile;
