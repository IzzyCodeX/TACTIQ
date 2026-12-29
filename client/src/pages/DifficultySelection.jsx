import './DifficultySelection.css'

function DiffSelection({ setCurrentPage }) {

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
                onclick = {() => setCurrentPage('home')}>
                    ← Back to Home
                </button>

                <div className='difficulty-intro'>
                    <h1>Choose your starting level</h1>
                    <p>
                        Select a difficulty level to begin your chess tactics training.
                    </p>
                </div>
            </section>
        </main>
    )
}

export default DiffSelection;