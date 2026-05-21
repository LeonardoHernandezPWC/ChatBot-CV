import {profile} from '../data/cvData';

function Contact() {
    return (
        <section id='contacto' className='panel-section'>
            <article className='panel-card panel-card-contact'>
                <h2 className='panel-title'>Contacto</h2>
                <p className='panel-text'>
                    Escríbeme o pregúntale al chatbot lo que necesites sobre mi CV.
                </p>
                <div className='contact-grid'>
                    <a href={`mailto:${profile.email}`} className='contact-tile'>
                        <span className='contact-icon'>✉</span>
                        <span>{profile.email}</span>
                    </a>
                    <a href={`tel:${profile.phoneTel}`} className='contact-tile'>
                        <span className='contact-icon'>📱</span>
                        <span>{profile.phone}</span>
                    </a>
                    <a
                        href={profile.linkedin}
                        target='_blank'
                        rel='noreferrer'
                        className='contact-tile'
                    >
                        <span className='contact-icon'>in</span>
                        <span>LinkedIn</span>
                    </a>
                    <a
                        href={profile.github}
                        target='_blank'
                        rel='noreferrer'
                        className='contact-tile'
                    >
                        <span className='contact-icon'>⌥</span>
                        <span>GitHub</span>
                    </a>
                </div>
            </article>
        </section>
    );
}

export default Contact;
