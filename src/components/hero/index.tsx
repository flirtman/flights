
import { TiArrowRight } from "react-icons/ti";

import Button from '../../ui/buttons';

import HeroBg from '../../assets/imgs/hero-bg.png';

import './styles.css';

const Hero = () => {
    return (
        <section id="hero" style={{backgroundImage: `url(${HeroBg})`}}>
            <p className="upper-text">Explore the world</p>
            <h1>Travel More, Live Better</h1>
            <p>Discover breathtaking destinations, create unforgettable memories.</p>
            <Button veriant={'black'} icon={<TiArrowRight/>} txt={'Plan Your Trip'} link={'/'} />
        </section>
    )
}

export default Hero;