export interface IFilmsData {
  id: number;
  nameEn: string | null;
  nameOriginal: string;
  nameRu: string;
  posterUrl: string;
  posterUrlPreview: string;
  ratingKinopoisk: number;
  year: number;
}

export interface IMovieCard {
  id: number;
  nameRu: string;
  posterUrl: string;
  ratingKinopoisk: number;
  type: string;
}
