import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import Favourite from './pages/Favourite'
import MyBoocking from './pages/MyBoocking'
import Seat from './pages/Seat'
import Fotter from './components/Fotter'
import { Toaster} from 'react-hot-toast';
const App = () => {
  
  const isAdminroute =useLocation().pathname.startsWith("/admin");
  return (
    <div>
      <Toaster />
      {!isAdminroute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/movie/:id/:date" element={<Seat />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/myboocking" element={<MyBoocking />} />
      </Routes>
      {!isAdminroute && <Fotter />}
    </div>
  );
}

export default App
