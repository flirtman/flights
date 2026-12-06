import Logo from '../../assets/imgs/logo.png';

import './styles.css';

const Header = () => {
    return (
        <section id="header">
            <a href="/">
                <img src={Logo} alt="Main Logo - Voyage" className='logo'/>
            </a>

            <ul className='main-nav'>
                <li><a href="/home" aria-current={'page'}>Home</a></li>
                <li><a href="/destinations">Destinations</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>

            <div>Search</div>
        </section>
    )
}

export default Header;