import React from "react";

import Showcase from './Showcase.jsx'
import Wardrobe from './Wardrobe.jsx'

export default function MainContent({ currentView = 'showcase' }) {
  return (
    <main className="main-content">
      {currentView === 'showcase' && <Showcase />}
      {currentView === 'wardrobe' && <Wardrobe />}
    </main>
  )
}
