import { useState, useEffect } from "react";

import { MovieCard } from "../components/MovieCard/MovieCard";
import { fetchData } from "../sevices/fetcher/fetchData";
import { IFilmsData } from "../utils/interfaces";

export const TopFilmsPage = () => {
 

  const [filmsData, setFilmData] = useState<IFilmsData[]>([]);

  useEffect(() => {
    fetchData<IFilmsData[]>("http://localhost:8080/films", setFilmData);
  }, []);

  return (
    <div className="movie-page">
      <div className="container">
        <div className="header">
          <h1 className="heading">Фильмы</h1>
        </div>
        <div></div>
        <div className="movie-grid">
          {filmsData &&
            filmsData.map((filmItem : IFilmsData) => {
              return (
                <MovieCard
                  key={filmItem.id}
                  {...filmItem}
                  type="movie"
                />
              );
            })}
        </div>
      </div>
    </div>
  );
};
