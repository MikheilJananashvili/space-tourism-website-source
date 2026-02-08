import './Technology.css'
import { useState } from 'react';
import { spaceData } from '../data';

type TechnologyProps = {
    name: string;
    images: {
        portrait: string;
        landscape: string;
    };
    description: string;
}

export const Technology = () => {

    const [activeIndex, setActiveIndex] = useState(0);

    const technology: TechnologyProps = spaceData.technology[activeIndex];

    return (
        <div className="technology">

            <h1 className='title'><strong>03</strong> SPACE LAUNCH 101</h1>
            <div className='flex'>
                <div className="technology-content">
                    <div className="technology-steps">

                        {spaceData.technology.map((tech, index) => (
                            <button
                                key={tech.name}
                                className={`step ${index === activeIndex ? 'active' : ''}`}
                                onClick={() => setActiveIndex(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>




                    <div className='technology-info'>
                        <p className="technology-label">THE TERMINOLOGY...</p>
                        <h1 className="technology-title">{technology.name}</h1>

                        <p className="technology-text">
                            {technology.description}
                        </p>
                    </div>
                </div>

                <div className="technology-image">
                    <img src={technology.images.portrait} alt="Rocket launch" />
                </div>
            </div>
        </div>
    )
}
