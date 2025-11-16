import './App.css';
import Navbar from './components/Navbar/Navbar.jsx';
import MainContent from './components/MainContent.jsx';
import { animesData } from "./utils/AnimeData.jsx";
import { useState } from 'react';
import Searchbar from './components/Navbar/Searhbar.jsx';
import NumResult from './components/Navbar/NumResult.jsx';
import AnimeList from './components/Main/Box/AnimeList.jsx';
import Box from './components/Main/Box/Box.jsx';
import AnimeDetail from './components/Main/AnimeDetail.jsx';


export default function App() {

  const [animes, setAnimes] = useState(animesData);
  const [selectedAnime, setSelectedAnime] = useState(animes[0]);

    function handleSelectedAnime(id) {
      const newAnime = animes.filter((anime) => anime.mal_id === id);
      setSelectedAnime(newAnime[0]);
    }

  return (
    <>
      <Navbar>
        <Searchbar>
          <NumResult animes={animes} />
        </Searchbar>
      </Navbar>
      <MainContent>
        <Box selectedAnime={selectedAnime}>
          <AnimeList animes={animes} onSelectedAnime={handleSelectedAnime} />
        </Box>
        <Box selectedAnime={selectedAnime}>
          <AnimeDetail selectedAnime={selectedAnime} />
        </Box>
      </MainContent>
      
    </>
  );
}