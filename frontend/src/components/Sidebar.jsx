import React from 'react'
import './styles/Sidebar.css'

export default function Sidebar({ onNavigate = () => {}, currentView = 'showcase' }) {
  return (
    <aside className="sidebar">
      <div className="brand">FAXION</div>

      <nav className="nav">
        <button
          type="button"
          className={`nav-item ${currentView === 'showcase' ? 'active' : ''}`}
          onClick={() => onNavigate('showcase')}
        >
          Showcase
        </button>

        <button
          type="button"
          className={`nav-item ${currentView === 'wardrobe' ? 'active' : ''}`}
          onClick={() => onNavigate('wardrobe')}
        >
          Wardrobe
        </button>
      </nav>

      <div className="sidebar-footer">v1.0</div>
    </aside>
  )
}