import axios from "axios";
import React from "react";

export const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NWYzMTZkOGNkNGU1Y2I5MjBjMDE4NDliMWE0MDc1YyIsIm5iZiI6MTc3NTU1OTU3Ny40MzcsInN1YiI6IjY5ZDRlMzk5ZGU0M2U2YjdhMzA3MTRjOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.SwXZLm3fOhyuhrCtHG7Yt54KYJQ5lrrSbtXG7UtGl9c",
  },
});

export default instance;
