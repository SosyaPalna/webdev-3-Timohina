import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {nanoid} from "nanoid"
import './App.css'

function App() {
  const [string, setString] = useState("")
  const [count, setCount] = useState(0)

  const genre = {
    drama: "Драма",
    comedy: "Комедия",
    fantasy: "Фантастика",
    thriller: "Триллер",
    another: "Другое"
  }

  const handleChange = (e) => {
    setString(e.target.value)
  }

  const [genres, setGenres] = useState(Object.entries(genre)[0][0])

  const handleCatChange = (e) => {
    setCategory(e.target.value)
  }

  return (
    <div className='movies'>
      <h1>Movie Tracker</h1>
      <div className='add_movie'>
        <h2>Добавить фильм</h2>
        <input onChange={handleChange} value={string} type="text" placeholder='введите название фильма'/>
        <span>Выберите жанр фильма</span>
        <select onChange={handleCatChange} name='' id=''>
          {Object.entries(genre).map((el) => (
            <option value={el[0]} key={el[0]}>{el[1]}</option>
          ))}
        </select>

      </div>
    </div>
  )
}

export default App
