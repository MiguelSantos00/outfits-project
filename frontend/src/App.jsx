import React, { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar.jsx'
import MainContent from './components/MainContent.jsx'

function App() {



  const [view, setView] = useState('showcase');

  return (
    <>
      <div className="App">
        <Sidebar onNavigate={setView} currentView={view} />
        <MainContent currentView={view} />
      </div>
    </>
  )
}

export default App
