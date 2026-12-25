import React from 'react';

const Container = ({children}) => {
    return (
  <div className="px-4 w-full sm:px-7 lg:px-12 max-w-[1440px] mx-auto">
      {children}
    </div>    );
};

export default Container;