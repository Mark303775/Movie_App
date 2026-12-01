import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Home = () => {
    const [movies,setmovies]=useState([])
    const [loading,setloading]=useState(true)
    const [error,seterror]=useState(null)

    useEffect(()=>{

      async function fetchmovies(){
        try{
            const res = await fetch(
          `${import.meta.env.VITE_API_URL}/movie/popular`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
              accept: "application/json",
            },
          },
        );
            if(!res.ok){
              throw new Error("the data not found")
            }
            const data=await res.json()
            setmovies(data.results)
        }catch(error){
         seterror(error.message)
    }finally{
      setloading(false)
    }
    }
    fetchmovies()

    },[])


 if(loading){
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-neutral-50 text-lg text-neutral-600 dark:bg-neutral-950 dark:text-neutral-400">
      data is loading ....
    </div>
  )
 }
  if(error){
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-neutral-50 text-lg text-amber-700 dark:bg-neutral-950 dark:text-amber-400">
        the data not found
      </div>
    )
  }
  return(
    <div className="min-h-screen bg-neutral-50 text-neutral-800 transition-colors dark:bg-neutral-950 dark:text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="py-10 text-center sm:py-14 motion-safe:animate-fade-up">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl dark:text-white">
            Popular Movies
          </h1>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-amber-500" />
        </div>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movies.map((movie, index)=>{
            return(
              <article
                key={movie.id}
                style={{ animationDelay: `${Math.min(index, 11) * 60}ms` }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-amber-500/20 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-[0_12px_40px_-12px_rgba(245,158,11,0.45)] motion-safe:animate-fade-up dark:bg-neutral-900"
              >
                <div className="aspect-[2/3] overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="line-clamp-1 text-lg font-semibold text-amber-700 dark:text-amber-400">
                    {movie.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {movie.overview}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      to={`/movies/${movie.id}`}
                      className="flex w-full items-center justify-center rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-sm transition duration-300 hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-95"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </section>
      </div>
    </div>
  )

}

export default Home
