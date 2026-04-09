import React, { useEffect } from "react";
import SideNav from "./partials/sideNav";
import TopNav from "./partials/TopNav";
import axios from "../utils/axios";
import Wallpaper from "./partials/Wallpaper";
import Cards from "./partials/Cards";
import { data } from "react-router-dom";

export default function Home() {
  document.title = "Moviesite";

  const [wallpaper, setWallpaper] = React.useState(null);
  const [cards, setCards] = React.useState(null);
  const getwallpaper = async () => {
    const d = await axios.get(`/trending/all/day`);
    let num = (Math.random() * d.data.results.length).toFixed();
    setWallpaper(d.data.results[num]);
  };

  useEffect(() => {
    !wallpaper && getwallpaper();
  }, []);

  const getcards = async () => {
    const p = await axios.get(`/trending/all/week`);
    setCards(p.data.results);
  
  };

  useEffect(() => {
    !cards && getcards();
  }, []);

  return wallpaper && cards ? (
    <>
      <SideNav />
      <div className="bg-[#1F1E24] h-full overflow-x-hidden w-[80%]">
        <TopNav />
        <Wallpaper wallpaper={wallpaper} />
        <Cards cards={cards} />
      </div>
    </>
  ) : (
    <h1>Loading </h1>
  );
}
