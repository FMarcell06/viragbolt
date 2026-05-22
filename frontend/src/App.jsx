import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './components/Home'
import { FlowersByCateg } from './components/FlowersByCateg'
import { SearchResult } from './components/SearchResult'

function App() {

  return (
    <BrowserRouter>
    <Routes>
    <Route path='/' element={ <Home/> } />
        <Route path='/flowersbycateg/:categId' element={ <FlowersByCateg /> } />
        <Route path='/search/:searchedWord' element={ <SearchResult /> } />
    </Routes>
    </BrowserRouter>
  )
}

export default App
