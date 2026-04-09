import axios from '../../utils/axios';
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
export default function SideNav() {
  

  return (
    <>
      <div className="bg-[#1F1E24] h-screen w-[20%] p-5 border-r-1 border-zinc-500">
        <h1 className="h-fit ml-3">
          <i class="ri-tv-fill text-[#6556CD] text-3xl mr-1"></i>
          <span className="text-xl text-zinc-100 font-semibold">MOVIES</span>
        </h1>
        <nav className=" text-zinc-400 mt-4 ml-3 flex flex-col justify-center ">
          <h1 className="text-xl text-zinc-100 font-semibold mb-3 ">Feeds</h1>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-4 duration-100">
            <i class="ri-fire-line"></i> Trending
          </Link>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-4 duration-100">
            <i class="ri-sparkling-line mr-1"></i>Popular
          </Link>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-4 duration-100">
            <i class="ri-movie-fill mr-1"></i>Movies
          </Link>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-4 duration-100">
            <i class="ri-tv-2-fill mr-1"></i>Tv Shows
          </Link>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-4 duration-100">
            <i class="ri-group-line mr-1"></i> People
          </Link>
        </nav>
        <hr className="bg-zinc-400 h-[1px]" />
        <nav className=" text-zinc-400 ml-3 mt-5 flex flex-col justify-center ">
          <h1 className="text-sm text-zinc-100 font-semibold mb-1 mt-1">
            Website Information
          </h1>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-1 duration-100">
            <i class="ri-info-i mr-1"></i>About
          </Link>
          <Link className="hover:bg-[#6556CD] rounded-md hover:text-zinc-100 p-1 duration-100">
            <i class="ri-mail-line mr-1"></i>Contact
          </Link>
        </nav>
      </div>
    </>
  );
}
