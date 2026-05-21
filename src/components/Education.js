import {profile} from '../data/cvData';

function Education() {
    return (
        <section id='educacion' className='panel-section'>
            <article className='panel-card'>
                <h2 className='panel-title'>Educación</h2>
                <ul className='panel-list'>
                    <li>
                        <strong>{profile.experiencia.puesto}</strong> —{' '}
                        {profile.experiencia.empresa} (actual)
                    </li>
                    <li>
                        <strong>{profile.education.degree}</strong> —{' '}
                        {profile.education.school}
                    </li>
                    <li>{profile.education.status}</li>
                    <li>{profile.education.graduation}</li>
                    <li>
                        <strong>{profile.project.title}:</strong>{' '}
                        {profile.project.description}
                    </li>
                </ul>
            </article>
        </section>
    );
}

export default Education;
