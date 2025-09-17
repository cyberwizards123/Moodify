import React from 'react'
import Navbar from './componnents/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import MoodSelection from './pages/MoodSelection'
import Playlist from './pages/Playlist'
import Favorites from './pages/Favorites'
import RecentlyPlayed from './pages/RecentlyPlayed'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/moodselection' element={<MoodSelection/>}/>
        <Route path="/playlist/:mood" element={<Playlist />} />
        <Route path='/favorites' element={<Favorites/>}/>
        <Route path='/recentlyplayed' element={<RecentlyPlayed/>}/>
      </Routes>
    </div>
  )
}

export default App
