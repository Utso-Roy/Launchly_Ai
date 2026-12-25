import React from "react";
import Sidebar from "../../Dashboard_Page/Sidebar/Sidebar";
import { Outlet } from "react-router";
import Navbar from "../../Components/Navbar/Navbar";

const DashboardLayout = () => {
  return (
    <div className="workspace min-h-screen pt-16">
      <a className="skip-link" href="#content">Skip to content</a>
      <Navbar />
      <div className="mx-auto max-w-[1600px] lg:flex">
        <Sidebar />
        <main id="content" tabIndex={-1} className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:p-9">
          <React.Suspense fallback={<p role="status">Loading workspace...</p>}>
            <Outlet />
          </React.Suspense>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
