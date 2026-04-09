import React from "react";
import { Link } from "react-router-dom";

export default function Wallpaper({ wallpaper }) {
  return (
    <div className="h-fit bg-transparent relative border-1">
      <img
        className="h-100 w-full object-cover rounded-md"
        src={`https://image.tmdb.org/t/p/original/${wallpaper.backdrop_path}`}
        alt=""
      />
      <div className="flex flex-col absolute top-30 left-10 text-zinc-100 bg-inherit h-50 p-1 gap-2">
        <h1 className=" text-4xl font-bold">
          {wallpaper.original_title || wallpaper.name}
        </h1>
        <div className="flex gap-3">
          <h3 className="text-sm">
            {" "}
            <i class="ri-megaphone-line text-yellow-400 "></i>{" "}
            {wallpaper.first_air_date || wallpaper.release_date}
          </h3>{" "}
          <h3 className="text-sm">
            {" "}
            <i class="ri-fire-line text-yellow-400"></i>{" "}
            {wallpaper.first_air_date || wallpaper.release_date}
          </h3>
        </div>
        <p className="max-h-10 mt-4 w-[90%]">{wallpaper.overview.slice(0, 200)}</p>
        <div className="mt-5 flex gap-4">
          <Link className="bg-[#1F1E24] font-semibold px-5 py-1 h-10 w-40 flex items-center justify-center rounded-md text-xl hover:bg-[#6556CD]">
            Watch Trailer
          </Link>
        </div>
      </div>
    </div>
  );
}
