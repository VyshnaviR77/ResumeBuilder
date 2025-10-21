import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Route, Routes } from 'react-router-dom'
import LadingPage from './pages/LadingPage'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'
import UserForm from './pages/UserForm'
import ResumeGenerator from './pages/ResumeGenerator'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {


  return (
    <>
     <Header/>

      <Routes>
        <Route path='/' element={<LadingPage/>} />
        <Route path='/resumegenerator' element={<ResumeGenerator/>} />
        <Route path='/form' element={<UserForm />} />
        <Route path='/History' element={<History/>} />
        <Route path='/*' element={<PageNotFound/>} />

      </Routes>
    <Footer/>
    </>
  )
}

export default App
