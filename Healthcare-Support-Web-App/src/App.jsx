import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/home/home'
import { Route, Routes } from 'react-router-dom'
import PatientSupportForm from './components/Patient Support Form/PatientSupportForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='PatientSupportForm' element={<PatientSupportForm />} />
    </Routes>
    </>
  )
}

export default App
