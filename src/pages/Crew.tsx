import './Crew.css'
import { useState } from 'react';
import { spaceData } from '../data';

type CrewProps = {
    name: string;
    role: string;
    bio: string;
    images: {
        png: string;
        webp: string;
    }
}


export const Crew = () => {

    const [activeIndex, setActiveIndex] = useState(0);

    const crew: CrewProps = spaceData.crew[activeIndex];

    return (
        <div className="crew">
            <div className="box">

                <div className="crew-left">
                    <h1 >
                        <strong>02</strong> MEET YOUR CREW
                    </h1>

                    <div>

                        <h2 className="crew-role">{crew.role}</h2>
                        <h3 className="crew-name">{crew.name}</h3>

                        <p className="crew-description">
                            {crew.bio}
                        </p>
                    </div>

                    <div className="crew-dots">
                        {spaceData.destinations.map((crew, index) => (
                            <button
                                key={crew.name}
                                className={`dot ${index === activeIndex ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            >
                            </button>
                        ))}
                    </div>
                </div>

                <div className="crew-right">
                    <img src={crew.images.png} alt="Douglas Hurley" />
                </div>

            </div>
        </div>
    )
}
