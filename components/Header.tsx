
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6">
        <div className="inline-block bg-white p-4 rounded-full shadow-md mb-4">
            <i className="fa-solid fa-seedling text-4xl text-green-500"></i>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 tracking-tight">
            Dream Garden Designer
        </h1>
        <p className="mt-4 text-lg text-green-700 max-w-2xl mx-auto">
            Bring your perfect garden to life. Use AI to generate and refine beautiful garden visuals with simple text prompts.
        </p>
    </header>
  );
};

export default Header;
