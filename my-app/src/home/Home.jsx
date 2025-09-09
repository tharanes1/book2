
import end from '../assets/end.jpg';

import "./Home.css";
import GenreCard from '../genrecard/GenreCard';
function Home() {
    return (
        <>
            <div className='image'>
                <img src={end}></img>
            </div>
            <div className='gen'>
                <h1>GENRES</h1>
                <div className='gene'>
                    <GenreCard name="thriller" />
                    <GenreCard name="fiction" />
                    <GenreCard name="tech" />
                    <GenreCard name="philosophy" />
                    <GenreCard name="romance" />
                    <GenreCard name="Manga" />
                </div>
            </div>
            <div className='exp'>
                <button>Explore All</button>
            </div>
        </>
    )
}

export default Home