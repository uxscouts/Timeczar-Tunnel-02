
{/*
import { useState } from 'react'
import CategoryList from './components/category/CategoryList';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>TimeCzar Tunnel 02</h1>
      <CategoryList/>
    </>
  )
}

export default App
*/}

import { useState } from 'react';
//import TimerBar from './components/TimerBar';
import CategoryList from './components/category/CategoryList';
// Import your other pages (e.g., StatsPage, SettingsPage)

export default function App() {
  const [activePage, setActivePage] = useState('categories');
  const [userId] = useState(1001);

  return (
    <div>
      {/* 40px Persistent Top Timer Bar */}
      <TimerBar userId={userId} />

      {/* Simple Navigation */}
      <nav style={{ padding: '0.5rem 1rem', borderBottom: '1px solid #eee' }}>
        <button onClick={() => setActivePage('categories')}>Categories</button>
        <button onClick={() => setActivePage('stats')}>Stats</button>
      </nav>

      {/* Main Page Content */}
      <main style={{ padding: '1rem' }}>
        {activePage === 'categories' && <CategoryList userId={userId} />}
        {activePage === 'stats' && <p>Stats page coming soon...</p>}
      </main>
    </div>
  );
}
