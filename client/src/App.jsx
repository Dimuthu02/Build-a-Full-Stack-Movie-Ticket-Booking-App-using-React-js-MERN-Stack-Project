import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import Favourite from './pages/Favourite'
import MyBoocking from './pages/MyBoocking'
import Seat from './pages/Seat'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/movie/:id/:date" element={<Seat />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/myboocking" element={<MyBoocking />} />
      </Routes>
    </div>
  );
}

export default App
