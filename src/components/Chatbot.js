import React, {useState, useRef, useEffect} from 'react';
import {preguntarIa, proveedorIaActivo, tieneIaConfigurada} from '../ia';
import {esRespuestaFallback, responder, respuestasCV} from '../logic/responder';

const MENSAJE_INICIAL =
    'Hola, soy el asistente de Leonardo. Pregúntame sobre su formación, habilidades o contacto.';

function Chatbot({embedded = false}) {
    const [messages, setMessages] = useState([
        {from: 'bot', text: MENSAJE_INICIAL},
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const proveedorIa = proveedorIaActivo();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }, [messages]);

    async function handleSend() {
        const pregunta = input.trim();
        if (!pregunta || loading) return;

        setInput('');
        setLoading(true);
        setMessages((prev) => [
            ...prev,
            {from: 'user', text: pregunta},
            {from: 'bot', text: proveedorIa ? 'Pensando...' : '...'},
        ]);

        let respuesta = responder(pregunta);

        if (esRespuestaFallback(respuesta) && tieneIaConfigurada()) {
            try {
                respuesta = await preguntarIa(pregunta, respuestasCV);
            } catch (error) {
                console.error(error);
                respuesta =
                    'No pude conectar con la IA. Revisa tu .env o la VPN de PwC.';
            }
        }

        setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = {from: 'bot', text: respuesta};
            return next;
        });
        setLoading(false);
    }

    function handleClear() {
        setMessages([{from: 'bot', text: MENSAJE_INICIAL}]);
    }

    const panel = (
        <div
            className={`chatbot-panel ${embedded ? 'chatbot-panel-embedded' : 'chatbot-panel-standalone'}`}
        >
            {embedded && (
                <div className='chatbot-panel-head'>
                    <span>🤖 Asistente del CV</span>
                    <div className='chatbot-head-actions'>
                        {proveedorIa && (
                            <span className='chatbot-badge-inline'>
                                IA {proveedorIa}
                            </span>
                        )}
                        <button
                            type='button'
                            className='btn-text'
                            onClick={handleClear}
                            disabled={loading}
                        >
                            Limpiar
                        </button>
                    </div>
                </div>
            )}
            {!embedded && proveedorIa && (
                <p className='chatbot-badge'>IA {proveedorIa} activa</p>
            )}
            <div className='chatbot-messages'>
                {messages.map((m, i) => (
                    <div key={i} className={`chat-row chat-row-${m.from}`}>
                        {m.from === 'bot' && !embedded && (
                            <span className='chat-avatar' aria-hidden>
                                🤖
                            </span>
                        )}
                        <div className={`chat-bubble chat-bubble-${m.from}`}>
                            {m.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className='chatbot-input-row'>
                <input
                    type='text'
                    placeholder='Pregunta sobre mi CV...'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) =>
                        e.key === 'Enter' && !loading && handleSend()
                    }
                    disabled={loading}
                />
                <button
                    type='button'
                    className='btn btn-dark btn-sm'
                    onClick={handleSend}
                    disabled={loading}
                >
                    {loading ? '...' : 'Enviar'}
                </button>
            </div>
        </div>
    );

    if (embedded) {
        return (
            <div id='chatbot' className='chatbot-embedded glass-panel-main'>
                {panel}
            </div>
        );
    }

    return (
        <section id='chatbot' className='chatbot-section-bottom'>
            <div className='chatbot-section-inner'>
                <h2 className='panel-title'>Chatbot del CV</h2>
                <p className='panel-text'>
                    Pregúntame sobre mi perfil profesional y académico.
                </p>
                <div className='chatbot-panel-full'>{panel}</div>
                <button
                    type='button'
                    className='btn btn-ghost btn-clear-standalone'
                    onClick={handleClear}
                    disabled={loading}
                >
                    Limpiar conversación
                </button>
            </div>
        </section>
    );
}

export default Chatbot;
