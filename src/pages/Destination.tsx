import { useState } from 'react';
import './Destination.css'
import { spaceData } from '../data';

type destinationProps = {
    name: string;
    images: {
        png: string;
        webp: string;
    };
    description: string;
    distance: string;
    travel: string;
}



const Destination = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const destination: destinationProps = spaceData.destinations[activeIndex];

    return (
        <div className='destination'>
            <div className="box">
                <div className='left'>
                    <h1><strong>01</strong> PICK YOUR DESTINATION</h1>
                    <img src={destination.images.png}
                        alt={destination.name}
                        className='planet' />
                </div>

                <div className='right'>
                    <div className='nav-dest'>
                        {spaceData.destinations.map((dest, index) => (
                            <button
                                key={dest.name}
                                className={`dest-btn ${index === activeIndex ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            >
                                {dest.name.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <div className='dest-info'>
                        <h2>{destination.name.toUpperCase()}</h2>
                        <p className='dest-text'>{destination.description}</p>
                        <div className='spacer'></div>
                        <div className='dest-stats'>
                            <div className='stat'>
                                <p className='stat-title'>AVG. DISTANCE</p>
                                <h3>{destination.distance.toUpperCase()}</h3>
                            </div>

                            <div className='stat'>
                                <p className='stat-title'>EST. TRAVEL TIME</p>
                                <h3>{destination.travel.toUpperCase()}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default Destination