import {profile} from '../data/cvData';

function About() {
    return (
        <section id='sobre-mi' className='panel-section'>
            <article className='panel-card'>
                <h2 className='panel-title'>Sobre mí</h2>
                <p className='panel-text'>{profile.summary}</p>
                <div className='mini-grid'>
                    <div>
                        <strong>{profile.age}</strong>
                        <span>años</span>
                    </div>
                    <div>
                        <strong>CDMX</strong>
                        <span>ubicación</span>
                    </div>
                    <div>
                        <strong>95%</strong>
                        <span>créditos</span>
                    </div>
                </div>
            </article>
        </section>
    );
}

export default About;
