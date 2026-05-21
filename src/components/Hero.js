import {profile} from '../data/cvData';
import Navbar from './Navbar';

function Hero() {
    return (
        <section id='inicio' className='landing'>
            <div className='shell-card'>
                <Navbar inShell />
                <div className='shell-grid'>
                    <div className='shell-left'>
                        <p className='eyebrow'>✦ BIENVENIDO A MI PORTAFOLIO</p>
                        <h1 className='headline-serif'>
                            Conoce mi perfil
                            <span className='headline-accent'> profesional</span>
                        </h1>
                        <p className='shell-lead'>{profile.summary}</p>
                        <div className='shell-actions'>
                            <a href='#chatbot' className='btn btn-dark'>
                                Hablar con el chatbot →
                            </a>
                            <a href='#contacto' className='btn btn-ghost'>
                                Contacto
                            </a>
                        </div>
                    </div>

                    <div className='shell-right'>
                        <div className='glass-chip glass-chip-top'>
                            <span className='chip-label'>Stack principal</span>
                            <div className='chip-tags'>
                                {profile.technical.slice(0, 4).map((t) => (
                                    <span key={t}>{t}</span>
                                ))}
                            </div>
                        </div>

                        <div className='hero-photo-slot'>
                            <img
                                src={`${process.env.PUBLIC_URL}/Image.jpg`}
                                alt={profile.name}
                                className='hero-photo'
                                onLoad={(e) => {
                                    e.currentTarget.nextElementSibling?.classList.remove(
                                        'is-visible',
                                    );
                                }}
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.nextElementSibling?.classList.add(
                                        'is-visible',
                                    );
                                }}
                            />
                            <div className='hero-photo-placeholder is-visible'>
                                <span className='placeholder-icon'>📷</span>
                                <p>Tu foto aparecerá aquí</p>
                                <small>
                                    Copia tu foto a{' '}
                                    <code>public/Image.jpg</code>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='shell-stats'>
                    <div className='stat-item'>
                        <strong>95%</strong>
                        <span>Créditos completados</span>
                    </div>
                    <div className='stat-item'>
                        <strong>{profile.age}</strong>
                        <span>Años</span>
                    </div>
                    <div className='stat-item'>
                        <strong>2026</strong>
                        <span>Graduación (mediados)</span>
                    </div>
                    <div className='stat-item'>
                        <strong>CDMX</strong>
                        <span>Ubicación</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
