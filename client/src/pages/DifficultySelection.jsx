import { useState } from 'react';
import './DifficultySelection.css'

function DiffSelection({ setCurrentPage }) {
    const[selectedDifficulty, setSelectedDifficulty] = useState(null);

    return(
        <main className='difficulty-page'>
            <header className='navbar'>
                <a href="/" className='brand'>
                TACTIQ
                </a>
            </header>

            <section className='difficulty-content'>
                <button 
                className='back-button' 
                onClick = {() => setCurrentPage('home')}>
                    ← Back to Home
                </button>

                <div className='difficulty-intro' >
                    <h1>Choose your starting level</h1>
                    <p>
                        Select a difficulty level to begin your chess tactics training.
                    </p>
                </div>
            </section>

            <div className='difficulty-options'>
                <button className={`difficulty-card ${
                    selectedDifficulty === 'beginner' ? 'selected' : ''
                }`}
                onClick={() => setSelectedDifficulty('beginner')}>
                    <h2>Beginner</h2>
                    <p>
                        Build you tactical foundations and recognize
                        common chess patterns.
                    </p>
                </button>

                <button className={`difficulty-card ${
                selectedDifficulty === 'intermediate' ? 'selected' : ''}
                `}
                onClick={() => setSelectedDifficulty('intermediate')}>
                    <h2>Intermediate</h2>
                    <p>
                        Challenge your calculation skills with more complex
                        tactical positions
                    </p>
                </button>
            </div>
        </main>
    )
}

export default DiffSelection;