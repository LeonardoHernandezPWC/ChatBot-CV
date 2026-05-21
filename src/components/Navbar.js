const links = [
    {id: 'inicio', label: 'Inicio'},
    {id: 'sobre-mi', label: 'Sobre mí'},
    {id: 'educacion', label: 'Educación'},
    {id: 'habilidades', label: 'Habilidades'},
    {id: 'contacto', label: 'Contacto'},
    {id: 'chatbot', label: 'Chatbot'},
];

function Navbar({inShell = false}) {
    return (
        <nav className={inShell ? 'navbar navbar-shell' : 'navbar'}>
            <a href='#inicio' className='navbar-brand'>
                <span className='brand-dot' />
                <span className='brand-name'>Leonardo</span>
            </a>
            <ul className='navbar-links'>
                {links.map((link) => (
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;
