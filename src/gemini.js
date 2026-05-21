import {GoogleGenerativeAI} from '@google/generative-ai';

const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

/** Modelo rápido y gratuito en Google AI Studio (tier free). */
const MODELO = 'gemini-2.0-flash';

export function tieneGeminiConfigurado() {
    return Boolean(apiKey && apiKey.trim());
}

export async function preguntarGemini(pregunta, datosCV) {
    if (!tieneGeminiConfigurado()) {
        throw new Error('NO_API_KEY');
    }

    const genAI = new GoogleGenerativeAI(apiKey.trim());
    const model = genAI.getGenerativeModel({model: MODELO});

    const prompt = `Eres un asistente del CV de Leonardo Hernández Grajales.
Responde SOLO con la información del JSON siguiente. No inventes datos.
Si la pregunta no está en los datos, dilo con cortesía y sugiere temas: nombre, contacto, estudios, habilidades, idiomas.
Responde en español, en 1-3 oraciones, tono profesional.

Datos del CV:
${JSON.stringify(datosCV, null, 2)}

Pregunta: ${pregunta}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return text?.trim() || 'No pude generar una respuesta. Intenta otra pregunta.';
}
