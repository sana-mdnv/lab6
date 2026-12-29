import React, { useState, useRef } from 'react';
import { MovieCard } from './MovieCard';

const API_KEY = 'ba069cc7'; // Вставьте сюда ваш ключ с omdbapi.com

export function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'error' | 'success'
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  const fetchMovies = async (rawQuery) => {
    const trimmed = rawQuery.trim();

    if (!trimmed) {
      setMovies([]);
      setStatus('error');
      setError('Введите название фильма для поиска');
      return;
    }

    if (status === 'loading') return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus('loading');
    setError(null);

    try {
      const url = `https://www.omdbapi.com/?s=${encodeURIComponent(trimmed)}&apikey=${API_KEY}`;
      const res = await fetch(url, { signal: controller.signal });

      if (!res.ok) {
        throw new Error(`Ошибка сети (HTTP ${res.status})`);
      }

      const data = await res.json();

      if (data.Response === 'False' || data.Error) {
        setMovies([]);
        setStatus('error');
        setError('Ничего не найдено');
        return;
      }

      setMovies(Array.isArray(data.Search) ? data.Search : []);
      setStatus('success');
    } catch (err) {
      if (err.name === 'AbortError') return;
      setMovies([]);
      setStatus('error');
      setError(err.message || 'Неизвестная ошибка при загрузке');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMovies(query);
  };

  return (
    <main className="container">
      <h1 className="page-title">Поиск фильмов</h1>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Например: Inception, Matrix, Avatar..."
          disabled={status === 'loading'}
        />
        <button
          type="submit"
          className="search-btn"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Поиск...' : 'Найти'}
        </button>
      </form>

      {status === 'idle' && (
        <p className="status-text">Введите название фильма и нажмите «Найти».</p>
      )}

      {status === 'loading' && (
        <p className="status-text">Загрузка...</p>
      )}

      {status === 'error' && (
        <div className="error-box">
          <p>Ошибка: {error}</p>
        </div>
      )}

      {status === 'success' && movies.length === 0 && (
        <p className="status-text">Ничего не найдено по вашему запросу.</p>
      )}

      {status === 'success' && movies.length > 0 && (
        <div className="movie-list">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}

export default App;