import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {nanoid} from "nanoid"
import './App.css'

function App() {
  const [string, setString] = useState("")
  const [count, setCount] = useState(0)
  const [rating, setRating] = useState(5)
  const [movies, setMovies] = useState([])
  const [comment, setComment] = useState("")




  const handleRatingChange = (e) => {
    setRating(parseInt(e.target.value))
  }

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

  const handleAdd = () => {
    const movie = {
      name: string,
      rating: rating,
      id: nanoid(),
      date: new Date(),
      ready: false,
      genre: genre,
      comment: comment
    }
    setMovies((val) => [movie, ...val])
    console.log(movies)
  }

  return (
    <div className='movies'>
      <h1>Movie Tracker</h1>
      <div className='add_movie'>
        <h2>Добавьте фильм</h2>
        <input onChange={handleChange} value={string} type="text" placeholder='введите название фильма'/>
        <span>Выберите жанр фильма</span>
        <select onChange={handleCatChange} name='' id=''>
          {Object.entries(genre).map((el) => (
            <option value={el[0]} key={el[0]}>{el[1]}</option>
          ))}
        </select>
          <div className='form-group'>
            <label>Оценка: {rating}</label>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={rating} 
                onChange={handleRatingChange} 
              />
          </div>
            <label>
            напишите краткий обзор:
            <textarea maxLength={500} value={comment} placeholder='Напишите свое мнение о фильме'></textarea>
          </label>
          <button onClick={handleAdd}>Добавить</button>
      </div>
    </div>
  )
}


export default App
