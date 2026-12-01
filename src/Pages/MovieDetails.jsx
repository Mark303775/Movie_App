import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [error, seterror] = useState(null);
  const [loading, setloading] = useState(true);
  const [movie, setmovie] = useState(null);

  useEffect(() => {
    async function fetchmoviedatails() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/movie/${id}`, {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("the data not found");
        }
        const data = await res.json();
        setmovie(data);
      } catch (error) {
        seterror(error.message);
      } finally {
        setloading(false);
      }
    }
    fetchmoviedatails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-neutral-50 text-lg text-neutral-600 dark:bg-neutral-950 dark:text-neutral-400">
        the data is loading...
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-neutral-50 text-lg text-amber-700 dark:bg-neutral-950 dark:text-amber-400">
        the data not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 transition-colors dark:bg-neutral-950 dark:text-neutral-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-10 sm:px-6 md:py-16 lg:flex-row lg:items-start lg:gap-14 lg:px-8">
        <div className="group w-56 shrink-0 sm:w-72 lg:w-80 motion-safe:animate-fade-up">
          <div className="aspect-[2/3] overflow-hidden rounded-2xl border border-amber-500/30 bg-neutral-200 shadow-[0_20px_60px_-20px_rgba(245,158,11,0.45)] transition duration-300 hover:border-amber-500/70 dark:bg-neutral-800">
            <img
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
          </div>
        </div>

        <div className="flex w-full flex-col text-center motion-safe:animate-fade-up lg:py-4 lg:text-start" style={{ animationDelay: "120ms" }}>
          <h1 className="text-3xl font-bold tracking-tight text-amber-700 sm:text-4xl lg:text-5xl dark:text-amber-400">
            {movie.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <div className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 font-semibold text-neutral-950 shadow-sm transition duration-300 hover:shadow-[0_0_20px_rgba(245,158,11,0.45)]">
              <span aria-hidden="true">★</span>
              <span>{movie.vote_average}</span>
              <span className="sr-only">rating</span>
            </div>
            <div className="rounded-full border border-amber-500/30 bg-white px-4 py-2 text-sm text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
              Released {movie.release_date}
            </div>
          </div>

          <div className="mx-auto my-6 h-px w-full max-w-md bg-amber-500/30 lg:mx-0" />

          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">Overview</h2>
          <p className="mt-3 max-w-2xl self-center text-base leading-relaxed text-neutral-700 sm:text-lg lg:self-start dark:text-neutral-300">
            {movie.overview}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
