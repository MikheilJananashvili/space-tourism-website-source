import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import { HomePage } from './pages/HomePage'
import Destination from './pages/Destination'
import { Crew } from './pages/Crew'
import { Technology } from './pages/Technology'

const App = () => {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/destination' element={<Destination />} />
        <Route path='/crew' element={<Crew />} />
        <Route path='/technology' element={<Technology />} />
      </Routes>
    </>
  )
}

export default App
