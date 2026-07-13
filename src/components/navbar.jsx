import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px6 m-3">
        <div className="flex h-full items-center gap-2">
         <img className="h-full w-auto object-contain " src="/icons/logo.png" alt="VAULIX" />
        </div>

         <div className="absolute left-1/2 top-1/2 hidden w-auto -translate-x-1/2 -translate-y-1/2 md:block">
          <img className="h-8 w-auto object-contain md:h-10" src="/icons/name.png" alt="name" />
         </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800 md:px-4 md:text-base">
            Log In
          </button>

          <button className="rounded-lg bg-sky-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-sky-600 md:px-4 md:text-base">
            Sign Up
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-slate-700 "></div>
    </nav>
  );
};

export default Navbar;
