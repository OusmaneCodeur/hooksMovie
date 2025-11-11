import React, { useState } from 'react';
import MovieList from './Components/MovieList';
import Filter from './Components/Filter';
import moviesData from './Movies';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


function App() {
  const [movies, setMovies] = useState(moviesData);
  const [filter, setFilter] = useState({ title: '', note: 0 });

  // Ajouter un film
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Filtrer les films
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.note >= filter.note
  );

  return (
    <div className="App">
      <h1>Mes Films</h1>
      <Filter setFilter={setFilter} addMovie={addMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
