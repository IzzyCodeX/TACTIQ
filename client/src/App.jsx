import { useState } from 'react';
import './App.css'
import chessBoard from './assets/Chess-board.png';
import DiffSelection from './pages/DifficultySelection';

function App() {
  const [currentPage, setCurrentPage] = useState('home');


  return currentPage === 'home' ?(
    <main className="app">
      <header className="navbar">
        <a href="/" className="brand">
        TACTIQ
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#progress">
            <span className='onDestop'>My Progress</span>
            <span className='onMobile'>Progress</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className='hero-content'>
        <p className="eyebrow">
          WELCOME TO YOUR TRAINING SPACE
        </p>
        
        <h1>THINK BETTER, PLAY SMARTER</h1>

        <p className="hero-description">
          Improve your tactical vision, recognize patterns, and become a more confident chess player.
        </p>

        <button className='primary-button' onClick={() => setCurrentPage('difficulty')}>
          Start Training <span>→</span>
        </button>
        </div>

        <div className='hero-visual'>
          <img src={chessBoard}
           alt="Knight checking the king" 
          className='hero-image'/>
        </div>
      </section>

      <section className='progress-section' id='progress'>
        <h2>
          Your Progress
        </h2>

        <div className='empty-state'>
          <p className="empty-state-title">
            Your journey starts here
          </p>

          <p>
            Your training statistics will appear here as you solve puzzles 
          </p>
        </div>
      </section>
    </main>
  ) : (
    <DiffSelection setCurrentPage={setCurrentPage} />
  );
}

export default App
