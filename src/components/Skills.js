import {profile} from '../data/cvData';

function Skills() {
    return (
        <section id='habilidades' className='panel-section'>
            <article className='panel-card'>
                <h2 className='panel-title'>Habilidades</h2>
                <div className='tags-wrap'>
                    {[
                        ...profile.technical,
                        ...profile.tools,
                        ...profile.softSkills,
                    ].map((item) => (
                        <span key={item} className='tag-pill'>
                            {item}
                        </span>
                    ))}
                </div>
                <p className='panel-text panel-text-spaced'>
                    <strong>Sistemas:</strong> {profile.systems.join(', ')}
                </p>
                <p className='panel-text'>
                    <strong>Idiomas:</strong> {profile.languages}
                </p>
            </article>
        </section>
    );
}

export default Skills;
