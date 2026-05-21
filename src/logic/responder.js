import {MENSAJE_FALLBACK, respuestasCV} from '../data/cvData';

function normalizar(pregunta) {
    return pregunta
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function tieneAlguna(palabras, lista) {
    return palabras.some((p) => lista.includes(p));
}

function mencionaPwC(texto, palabras) {
    return (
        /pwc|pricewaterhouse|pricewaterhousecoopers/.test(texto) ||
        tieneAlguna(palabras, [
            'pwc',
            'intern',
            'interno',
            'internship',
            'practicas',
            'practicante',
            'practica',
            'trainee',
        ])
    );
}

function mencionaTrabajo(palabras) {
    return tieneAlguna(palabras, [
        'trabajo',
        'trabaja',
        'trabajar',
        'empleo',
        'empresa',
        'firma',
        'laboral',
        'consultoria',
        'consultora',
        'puesto',
        'rol',
        'cargo',
        'ocupacion',
        'desempeno',
        'desempena',
    ]);
}

function mencionaSoftSkills(texto, palabras) {
    return (
        /soft\s*[-]?\s*skills?/.test(texto) ||
        tieneAlguna(palabras, [
            'softskills',
            'softskill',
            'soft',
            'skills',
            'interpersonales',
            'cualidades',
            'liderazgo',
            'trabajador',
            'equipo',
            'colaborativo',
        ])
    );
}

export function responder(pregunta) {
    const texto = normalizar(pregunta);
    const palabras = texto.match(/\b[\w#]+\b/g) || [];

    const palabrasEstudio = [
        'estudio',
        'estudia',
        'estudios',
        'estudiando',
        'universidad',
        'facultad',
        'escuela',
        'unam',
        'aragon',
    ];
    const palabrasCarrera = [
        'carrera',
        'ingenieria',
        'computacion',
        'grado',
        'licenciatura',
    ];
    const palabrasUbicacion = [
        'ubicacion',
        'ubica',
        'vive',
        'reside',
        'domicilio',
        'localizacion',
        'ciudad',
        'mexico',
    ];
    const palabrasResumen = [
        'resumen',
        'perfil',
        'presentacion',
        'describe',
        'descripcion',
        'quien',
        'sobre',
    ];

    if (tieneAlguna(palabras, ['anos', 'edad'])) return respuestasCV.edad;
    if (palabras.includes('nombre')) return respuestasCV.nombre;
    if (tieneAlguna(palabras, palabrasResumen)) return respuestasCV.resumenGeneral;

    if (
        mencionaPwC(texto, palabras) ||
        mencionaTrabajo(palabras) ||
        (palabras.includes('experiencia') &&
            !tieneAlguna(palabras, ['academico', 'academica', 'proyecto']))
    ) {
        return respuestasCV.experienciaPwC;
    }

    if (
        palabras.includes('donde') &&
        (palabras.includes('trabaja') ||
            palabras.includes('trabajo') ||
            palabras.includes('labora'))
    ) {
        return respuestasCV.experienciaPwC;
    }

    if (
        tieneAlguna(palabras, [
            'termino',
            'termina',
            'terminada',
            'finalizo',
            'finalizada',
            'graduado',
            'graduacion',
            'graduarse',
            'creditos',
            '2026',
        ]) ||
        (tieneAlguna(palabras, ['cuando', 'fecha']) &&
            tieneAlguna(palabras, ['gradua', 'graduacion', 'termina', 'carrera']))
    ) {
        return respuestasCV.estadoCarrera;
    }

    if (
        tieneAlguna(palabras, ['carrera', 'universidad', 'estudios', 'licenciatura']) &&
        tieneAlguna(palabras, ['termino', 'finalizo', 'graduado', 'creditos'])
    ) {
        return respuestasCV.estadoCarrera;
    }

    if (palabras.includes('donde') && tieneAlguna(palabras, palabrasEstudio)) {
        return respuestasCV.lugarEstudios;
    }

    if (
        (palabras.includes('que') || palabras.includes('cual')) &&
        tieneAlguna(palabras, [...palabrasEstudio, ...palabrasCarrera])
    ) {
        return respuestasCV.gradoEstudios;
    }

    if (
        tieneAlguna(palabras, palabrasUbicacion) ||
        (palabras.includes('donde') &&
            (palabras.includes('vive') || palabras.includes('esta')))
    ) {
        return respuestasCV.ubicacion;
    }

    if (tieneAlguna(palabras, palabrasCarrera)) return respuestasCV.gradoEstudios;
    if (tieneAlguna(palabras, palabrasEstudio)) return respuestasCV.lugarEstudios;

    if (
        tieneAlguna(palabras, [
            'contacto',
            'telefono',
            'email',
            'correo',
            'linkedin',
            'github',
            'git',
            'comunicar',
            'comunico',
            'comunicarse',
            'comunicacion',
            'llamar',
            'whatsapp',
        ])
    ) {
        return respuestasCV.contacto;
    }

    if (
        tieneAlguna(palabras, [
            'educacion',
            'formacion',
            'proyecto',
            'academico',
        ]) ||
        (palabras.includes('experiencia') &&
            tieneAlguna(palabras, ['academico', 'proyecto', 'universidad']))
    ) {
        return respuestasCV.educacion;
    }

    if (
        tieneAlguna(palabras, [
            'lenguajes',
            'programacion',
            'programa',
            'codigo',
            'codigos',
            'javascript',
            'react',
            'html',
            'css',
        ]) ||
        palabras.includes('c#') ||
        texto.includes('c#')
    ) {
        return respuestasCV.lenguajes;
    }

    if (tieneAlguna(palabras, ['herramientas', 'software', 'office'])) {
        return respuestasCV.herramientas;
    }

    if (tieneAlguna(palabras, ['sistemas', 'operativos', 'windows', 'linux'])) {
        return respuestasCV.sistemas;
    }

    if (mencionaSoftSkills(texto, palabras)) return respuestasCV.softSkills;

    if (tieneAlguna(palabras, ['habilidades', 'fortalezas', 'competencias'])) {
        return respuestasCV.habilidades;
    }

    if (tieneAlguna(palabras, ['idioma', 'idiomas', 'lengua', 'lenguas', 'ingles'])) {
        return respuestasCV.idiomas;
    }

    return MENSAJE_FALLBACK;
}

export function esRespuestaFallback(texto) {
    return texto === MENSAJE_FALLBACK;
}

export {respuestasCV, MENSAJE_FALLBACK};
