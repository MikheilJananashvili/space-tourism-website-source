import './HomePage.css'
import { Link } from 'react-router-dom'


export const HomePage = () => {
    return (
        <div className="homePage">
            <div className='box'>
                <div className="leftSide">
                    <p className="text1">SO, YOU WANT TO TRAVEL TO</p>
                    <p className="text2">SPACE</p>
                    <p className="text3">Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of this world experience!</p>
                </div>

                <div className="rightSide">
                    <Link to='destination' className="explore">EXPLORE</Link>
                </div>
            </div>
        </div>
    )
}
