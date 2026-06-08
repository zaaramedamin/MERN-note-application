import { PlusIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router";
export const NavBar = () => {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl px-4 py-4 py">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-blod text-primary font-mono tracking-tighter">
            Note App
          </h1>
          <div className="flex items-center gap-4">
            <Link to={"/create"} className="btn btn-primary">
              <PlusIcon className="w-4 h-4" /> 
              <span>New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default NavBar;
