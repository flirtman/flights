import './styles.css';

type Veriant = {
    veriant?: 'black' | 'transparent' | '';
    icon?: React.ReactNode | null;
    txt: string;
    link: string | ((() => void | Promise<void>))
}

const Button = (settings : Veriant) => {

    if(typeof settings.link === 'function') {
        return (
            <button className="btn" onClick={settings.link} data-veriant={settings.veriant}>{settings.txt} {settings.icon ?? ''}</button>
        )
    }

    return (
        <a className="btn" href={settings.link} data-veriant={settings.veriant}>{settings.txt} {settings.icon ?? ''}</a>
    )
}

export default Button; 