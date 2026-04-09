import React from "react";
import Dropdown from "./Dropdown";

export default function Cards({ cards }) {
  console.log(cards);
  return (
    <div>
      <div className="text-zinc-400 px-6 py-2 flex justify-between">
        <h1 className="text-xl font-semibold ">Trending</h1>
      </div>

      <div className="w-full h-fit flex overflow-y-scroll">
        {cards.map((item) => (
          <div className="card h-45 w-40 flex flex-col p-1 gap-2 rounded-md text-zinc-100 hover:bg-[#6556CD]">
            <img
              className="object-cover h-30 w-40  rounded-md "
              src={`https://image.tmdb.org/t/p/original/${item.backdrop_path}`}
            />
            <h1 className="w-40 text-sm leading-3 font-bold">
              {item.original_title || item.name}
            </h1>
            <p className="text-xs">{item.overview.slice(0, 50)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
