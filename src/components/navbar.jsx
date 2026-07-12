import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black">
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-center justify-between px-4 md:px-6 py-6 md:py-8">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔒</span>
          <h1 className="text-2xl font-bold text-white">PassVault</h1>
        </div>

         

        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <button className="rounded-lg border border-slate-700 px-4 py-2 text-slate-300 transition hover:bg-slate-800">
            Log In
          </button>

          <button className="rounded-lg bg-sky-500 px-4 py-2 font-medium text-white transition hover:bg-sky-600">
            Sign Up
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-slate-700 "></div>
    </nav>
  );
};

export default Navbar;
