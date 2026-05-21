import {profile} from '../data/cvData';

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className='site-footer'>
            <p>
                © {year} {profile.name} · Portafolio con chatbot de CV
            </p>
        </footer>
    );
}

export default Footer;
