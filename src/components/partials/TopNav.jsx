import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "../../utils/axios";
import noimage from "../../assets/noimage.jpg";
export default function TopNav() {
  const [search, setSearch] = React.useState("");
  const [result, setResult] = React.useState();

  const getsearch = async () => {
    const d = await axios.get(`/search/multi?query=${search}`);
    setResult(d.data.results);
  };
  useEffect(() => {
    getsearch();
  }, [search]);
  return (
    <div className="h-13 relative ml-50">
      <i class="ri-search-line text-2xl text-zinc-100 mr-3"></i>
      <input
        className=" h-14 p-4 w-[50%] text-zinc-100 rounded-md outline-none"
        type="text"
        placeholder="Search"
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
      {search.length > 0 && (
        <i
          onClick={() => {
            setSearch("");
          }}
          class="ri-close-line text-2xl text-zinc-100"
        ></i>
      )}
      <div className="searchBarinfo max-h-70 w-[55%] absolute rounded-md  bg-zinc-100 overflow-y-scroll z-10">
        {result &&
          result.map((item, i) => {
            return (
              <Link
                key={i}
                className="bg-zinc-300 w-[100%] p-4 flex items-center justify-start gap-10 hover:bg-[#6556CD]"
              >
                <img
                  className="object-cover rounded-md h-15 w-15"
                  src={
                    item.poster_path || item.backdrop_path
                      ? `https://image.tmdb.org/t/p/original/${item.poster_path || item.backdrop_path}`
                      : noimage
                  }
                />
                <span className="font-semibold"></span>

                <div className="flex gap-[1px] w-50 flex-col">
                  {item.original_title || item.name || item.title}
                  <span>Aired on: {item.first_air_date}</span>
                  <span>Lang: {item.original_language}</span>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
}
