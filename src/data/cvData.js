export const profile = {
    name: 'Leonardo Hernández Grajales',
    title: 'Ingeniería en Computación',
    subtitle: 'FES Aragón, UNAM · 95% de créditos',
    location: 'Ciudad de México, México',
    age: 24,
    email: 'leohdzico@gmail.com',
    phone: '+52 55 8003 2137',
    phoneTel: '+525580032137',
    linkedin: 'https://www.linkedin.com/in/leonardo-hernandez-72908b345/',
    github: 'https://github.com/LeonardoHernandezPWC',
    summary:
        'Estudiante de Ingeniería en Computación con el 95% de créditos completados y graduación estimada para mediados de 2026. Actualmente es Intern en PwC AC Mexico. Le interesa el desarrollo de software, el trabajo en equipo y la resolución de problemas con enfoque práctico.',
    education: {
        degree: 'Ingeniería en Computación',
        school: 'Facultad de Estudios Superiores Aragón (UNAM)',
        status: '95% de créditos completados',
        graduation: 'Graduación estimada: mediados de 2026',
    },
    experiencia: {
        puesto: 'Intern',
        empresa: 'PwC AC Mexico',
        descripcion:
            'Desempeña funciones como Intern en PwC AC Mexico, aplicando conocimientos de desarrollo y tecnología en un entorno profesional de consultoría.',
    },
    project: {
        title: 'Proyecto académico',
        description:
            'Desarrollo de un sitio web para un negocio familiar utilizando C# y JavaScript.',
    },
    technical: ['C', 'C#', 'JavaScript', 'HTML', 'CSS', 'React'],
    tools: ['Visual Studio Code', 'Microsoft Office', 'Google Drive', 'Google Docs'],
    systems: ['Windows', 'Linux'],
    softSkills: [
        'Trabajo en equipo',
        'Comunicación efectiva',
        'Liderazgo',
        'Adaptabilidad',
        'Solución de problemas',
    ],
    languages: 'Inglés avanzado (lectura, escritura, gramática y conversación)',
};

/** Datos que usa el chatbot (reglas + IA). */
export const respuestasCV = {
    nombre: `${profile.name} es su nombre completo.`,
    contacto: `Puedes contactarlo al teléfono ${profile.phone}, por email en ${profile.email}, en LinkedIn: ${profile.linkedin} o en GitHub: ${profile.github}`,
    ubicacion: `Está ubicado en ${profile.location}.`,
    resumenGeneral: profile.summary,
    gradoEstudios: `Actualmente estudia ${profile.education.degree} en ${profile.education.school}.`,
    lugarEstudios: `Estudia en la ${profile.education.school}.`,
    educacion: profile.project.description,
    experienciaPwC: `Actualmente trabaja como ${profile.experiencia.puesto} en ${profile.experiencia.empresa}. ${profile.experiencia.descripcion}`,
    lenguajes: `Maneja los lenguajes ${profile.technical.slice(0, 3).join(', ')} y frameworks como React.`,
    herramientas: `Utiliza ${profile.tools.join(', ')}.`,
    sistemas: `Tiene experiencia con sistemas operativos ${profile.systems.join(' y ')}.`,
    habilidades: `Sus habilidades interpersonales incluyen ${profile.softSkills.slice(0, 4).join(', ')}.`,
    softSkills: `Posee cualidades como trabajo colaborativo, comunicación eficaz y liderazgo.`,
    idiomas: `Posee un nivel avanzado de inglés, certificado en lectura, escritura, gramática y conversación.`,
    edad: `${profile.name.split(' ')[0]} tiene ${profile.age} años.`,
    estadoCarrera: `${profile.education.status}. ${profile.education.graduation}. Aún no ha terminado la licenciatura.`,
};

export const MENSAJE_FALLBACK =
    'Lo siento, no entiendo esa pregunta sobre el CV de Leonardo. Prueba preguntar por su nombre, contacto, estudios, experiencia en PwC, habilidades o idiomas.';
