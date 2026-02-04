import React from "react";

const Header = ({ onMenuClick }) => {
    const handelMenuClick =()=>{
        onMenuClick();
    }
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-teal-800 dark:bg-gray-900 text-white shadow dark:border-b border-gray-700">
      <div className="flex items-center gap-4">
        <button
          onClick={handelMenuClick}
          className="focus:outline-none"
          aria-label="Open Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <h1 className="text-lg font-semibold">Sales Dashboard</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm hidden sm:block">Hello User</span>
        <img
          src='https://www.freepik.com/free-vector/smiling-young-man-illustration_356306451.htm#fromView=keyword&page=1&position=0&uuid=813cb022-d2b8-48e2-a160-d7e95ed09224&query=Avatar'
          alt="User Avatar"
          className="w-8 h-8 rounded-full border-2 border-white"
        />
      </div>
    </header>
  );
};

export default Header;
