import toast, { Toaster } from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { fetchMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';
import SearchBar from '../SearchBar/SearchBar';
import './App.module.css';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import css from './App.module.css';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';
import Pagination from '../Pagination/Pagination';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [guery, setGuery] = useState('');

  const openModal = (selectedMovie: Movie) => {
    setSelectedMovie(selectedMovie);
  };
  const closeModal = () => {
    setSelectedMovie(null);
  };

  const { data, isFetching, isError, error, isSuccess } = useQuery({
    queryKey: ['movies', guery, currentPage],
    queryFn: () => fetchMovies(guery, currentPage),
    enabled: guery !== '',
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (isSuccess && data.results.length === 0) {
      toast('No movies found for your request.', {
        style: { background: '#ff3a3a6e', color: '#0b586b' },
      });
    }
  }, [isSuccess, data]);

  const totalPages = data?.total_pages ?? 0;

  const handleSearch = async (newQuery: string) => {
    setGuery(newQuery);
    setCurrentPage(1);
  };

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {data && totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
      {data && <MovieGrid onSelect={openModal} movies={data.results} />}
      <Toaster />
      {isFetching && !data?.results.length && (
        <Loader message="Loading movies, please wait..." />
      )}
      {isError && <ErrorMessage message={error.message} />}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
