import React, { useState } from 'react';

const FALLBACK_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'%3E%3Crect fill='%23e5e7eb' width='300' height='450'/%3E%3Ctext fill='%234b5563' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='20' font-family='Arial, sans-serif'%3EНет постера%3C/text%3E%3C/svg%3E";

export function MovieCard({ movie }) {
  const [imgSrc, setImgSrc] = useState(
    movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER
  );

  return (
    <article className="movie-card">
      <img
        src={imgSrc}
        alt={movie.Title}
        className="movie-poster"
        onError={() => setImgSrc(FALLBACK_POSTER)}
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">
          <strong>Год:</strong> {movie.Year}
        </p>
        {movie.Type && (
          <p className="movie-type">
            <strong>Тип:</strong> {movie.Type}
          </p>
        )}
      </div>
    </article>
  );
}