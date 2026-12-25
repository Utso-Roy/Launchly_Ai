import React from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';

const Root = () => {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Navbar />
      <main id="content" tabIndex={-1} className="site pt-16">
        <React.Suspense fallback={<p role="status">Loading page...</p>}>
          <Outlet />
        </React.Suspense>
      </main>
      <Footer />
    </>
  );
};

export default Root;
