import Header from "./Components/Header";
import Footer from "./Components/Layouts/Footer";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import MovieDetails from "./Pages/MovieDetails";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-800 transition-colors dark:bg-neutral-950 dark:text-neutral-300">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/movies/:id" element={<MovieDetails />}/>
            {/* <Route path="*" element={<NotFound/>}/> */} 
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
