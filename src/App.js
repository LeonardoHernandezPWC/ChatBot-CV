import React, {useState, useRef, useEffect} from 'react';

const respuestasCV = {
    nombre: 'Leonardo Hernández Grajales es su nombre completo.',
    contacto:
        'Puedes contactarlo al teléfono 55 8003 2137, por email en leohdzico@gmail.com, o a través de LinkedIn: https://www.linkedin.com/in/leonardo-hernandez-72908b345/',
    ubicacion: 'Está ubicado en la Ciudad de México, México.',
    resumenGeneral:
        'Leonardo es un estudiante de Ingeniería en Computación con el 95% de créditos completados, próximo a graduarse a finales de 2025.',
    gradoEstudios:
        'Actualmente estudia Ingeniería en Computación en FES Aragón, UNAM.',
    lugarEstudios:
        'Estudia en la Facultad de Estudios Superiores Aragón (UNAM).',
    educacion:
        'Tiene un proyecto académico donde desarrolló un sitio web para un negocio familiar, usando C# y JavaScript.',
    lenguajes:
        'Maneja los lenguajes C, C# y JavaScript, además de conocimientos en HTML, CSS y frameworks como React.',
    herramientas:
        'Utiliza Microsoft Office avanzado, Visual Studio Code y herramientas de Google como Drive y Docs.',
    sistemas: 'Tiene experiencia con sistemas operativos Windows y Linux.',
    habilidades:
        'Sus habilidades interpersonales incluyen trabajo en equipo, solución de problemas, comunicación efectiva y adaptabilidad.',
    softSkills:
        'Leonardo posee cualidades como trabajo colaborativo, comunicación eficaz y liderazgo, que lo hacen un buen trabajador en equipo.',
    idiomas:
        'Posee un nivel avanzado de inglés, certificado en lectura, escritura, gramática y conversación.',
    edad: 'Leonardo tiene 24 años.',
    estadoCarrera:
        'No ha terminado la carrera aún, pero ha completado el 95% de los créditos requeridos.',
};

function normalizar(pregunta) {
    return pregunta
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function tieneAlguna(palabras, lista) {
    return palabras.some((p) => lista.includes(p));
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

function responder(pregunta) {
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

    // --- Reglas compuestas (más específicas primero) ---

    if (tieneAlguna(palabras, ['anos', 'edad'])) return respuestasCV.edad;

    if (palabras.includes('nombre')) return respuestasCV.nombre;

    if (tieneAlguna(palabras, palabrasResumen)) return respuestasCV.resumenGeneral;

    if (
        tieneAlguna(palabras, [
            'termino',
            'termina',
            'terminada',
            'finalizo',
            'finalizada',
            'graduado',
            'graduacion',
            'creditos',
        ]) &&
        tieneAlguna(palabras, ['carrera', 'universidad', 'estudios', 'licenciatura'])
    ) {
        return respuestasCV.estadoCarrera;
    }

    // "donde estudio / donde estudia" → escuela (no ubicación)
    if (
        palabras.includes('donde') &&
        tieneAlguna(palabras, palabrasEstudio)
    ) {
        return respuestasCV.lugarEstudios;
    }

    // "que estudio / que carrera" → grado académico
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
            'experiencia',
        ])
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

    if (mencionaSoftSkills(texto, palabras)) {
        return respuestasCV.softSkills;
    }

    if (tieneAlguna(palabras, ['habilidades', 'fortalezas', 'competencias'])) {
        return respuestasCV.habilidades;
    }

    if (tieneAlguna(palabras, ['idioma', 'idiomas', 'lengua', 'lenguas', 'ingles'])) {
        return respuestasCV.idiomas;
    }

    return 'Lo siento, no entiendo esa pregunta sobre el CV de Leonardo. Prueba preguntar por su nombre, contacto, estudios, habilidades, soft skills o idiomas.';
}

function App() {
    const [messages, setMessages] = useState([
        {
            from: 'bot',
            text: 'Hola, soy un chatbot especializado en el CV de Leonardo Hernández. ¿Tienes alguna pregunta acerca de su formación, contacto o habilidades?',
        },
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }, [messages]);

    function handleSend() {
        const pregunta = input.trim();
        if (!pregunta) return;

        const respuesta = responder(pregunta);
        setMessages((prev) => [
            ...prev,
            {from: 'user', text: pregunta},
            {from: 'bot', text: respuesta},
        ]);
        setInput('');
    }

    function handleClear() {
        setMessages([
            {
                from: 'bot',
                text: 'Hola, soy un chatbot especializado en el CV de Leonardo Hernández. ¿Tienes alguna pregunta acerca de su formación, contacto o habilidades?',
            },
        ]);
    }

    return (
        <div
            style={{
                height: 'calc(100vh - 20px)',
                width: '100vw',
                display: 'flex',
                flexDirection: 'column',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                backgroundColor: 'white',
            }}
        >
            <header
                style={{
                    backgroundColor: '#001f4d',
                    color: 'white',
                    padding: '15px 20px',
                    fontSize: 20,
                    fontWeight: 'bold',
                    textAlign: 'center',
                    userSelect: 'none',
                }}
            >
                Chat Bot Personal - CV Leonardo Hernández
            </header>

            <main
                style={{
                    flex: 1,
                    padding: 20,
                    overflowY: 'auto',
                    backgroundColor: '#fff',
                }}
            >
                {messages.map((m, i) => (
                    <div
                        key={i}
                        style={{
                            display: 'flex',
                            justifyContent:
                                m.from === 'bot' ? 'flex-start' : 'flex-end',
                            marginBottom: 10,
                            alignItems: 'flex-start',
                        }}
                    >
                        {m.from === 'bot' && (
                            <div
                                style={{
                                    marginRight: 10,
                                    fontSize: 24,
                                    userSelect: 'none',
                                }}
                                aria-label='robot icon'
                                title='Robot'
                            >
                                🤖
                            </div>
                        )}
                        <div
                            style={{
                                backgroundColor:
                                    m.from === 'bot' ? '#e1e7f3' : '#a7d7a7',
                                color: '#222',
                                padding: '10px 15px',
                                borderRadius: 20,
                                maxWidth: '70%',
                                whiteSpace: 'pre-wrap',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                fontFamily:
                                    m.from === 'bot'
                                        ? 'Monaco, monospace'
                                        : 'inherit',
                                fontWeight:
                                    m.from === 'bot' ? 'bold' : 'normal',
                            }}
                        >
                            {m.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </main>

            <footer
                style={{
                    padding: 15,
                    borderTop: '1px solid #ddd',
                    display: 'flex',
                    gap: 10,
                    backgroundColor: 'white',
                }}
            >
                <input
                    type='text'
                    placeholder='Escribe tu pregunta...'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    style={{
                        flex: 1,
                        padding: 12,
                        fontSize: 16,
                        borderRadius: 20,
                        border: '1px solid #ccc',
                        outline: 'none',
                    }}
                />
                <button
                    onClick={handleSend}
                    style={{
                        padding: '0 20px',
                        borderRadius: 20,
                        border: 'none',
                        backgroundColor: '#007bff',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                    }}
                >
                    Enviar
                </button>
                <button
                    onClick={handleClear}
                    style={{
                        padding: '0 20px',
                        borderRadius: 20,
                        border: 'none',
                        backgroundColor: '#e55353',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                    }}
                    title='Borrar conversación'
                >
                    Limpiar
                </button>
            </footer>
        </div>
    );
}

export default App;
