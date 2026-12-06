import { TiArrowRight } from "react-icons/ti";

import Button from '../../ui/buttons';

import './styles.css';

const PopularDestinations = () => {
    return (
        <section id="popular-destinations"> 
            <div className="popular-destinations-content">
                <h2>Popular Destinations</h2>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                <Button veriant={'black'} icon={<TiArrowRight/>} txt={'View All Destinations'} link={'/'} />
            </div>
            <div className="destination-card">1</div>
            <div className="destination-card">2</div>
            <div className="destination-card">3</div>
        </section>
    ) 
}

export default PopularDestinations