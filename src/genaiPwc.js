const apiKey = process.env.REACT_APP_GENAI_API_KEY;
const baseUrl = process.env.REACT_APP_GENAI_BASE_URL;
const model = process.env.REACT_APP_GENAI_MODEL || 'gpt-4o-mini';
const useProxy = process.env.REACT_APP_GENAI_USE_PROXY === 'true';

const SYSTEM_PROMPT = `Eres un asistente del CV de Leonardo Hernández Grajales.
Responde SOLO con la información del JSON del CV. No inventes datos.
Si la pregunta no está en los datos, dilo con cortesía y sugiere temas: nombre, contacto, estudios, habilidades, idiomas.
Responde en español, en 1-3 oraciones, tono profesional.`;

export function tieneGenaiPwcConfigurado() {
    if (useProxy) {
        return Boolean(model?.trim());
    }
    return Boolean(apiKey?.trim() && baseUrl?.trim() && model?.trim());
}

function buildChatCompletionsUrl() {
    if (useProxy) {
        return '/api/genai/v1/chat/completions';
    }

    const base = baseUrl.trim().replace(/\/+$/, '');
    if (base.includes('/chat/completions')) {
        return base;
    }
    if (base.endsWith('/v1')) {
        return `${base}/chat/completions`;
    }
    return `${base}/v1/chat/completions`;
}

export async function preguntarGenaiPwc(pregunta, datosCV) {
    if (!tieneGenaiPwcConfigurado()) {
        throw new Error('NO_GENAI_CONFIG');
    }

    const url = buildChatCompletionsUrl();
    const headers = {
        'Content-Type': 'application/json',
    };

    if (!useProxy && apiKey) {
        headers.Authorization = `Bearer ${apiKey.trim()}`;
    }

    const body = {
        model: model.trim(),
        messages: [
            {
                role: 'system',
                content: `${SYSTEM_PROMPT}\n\nDatos del CV:\n${JSON.stringify(datosCV, null, 2)}`,
            },
            {role: 'user', content: pregunta},
        ],
        max_tokens: 500,
    };

    const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const detail =
            data?.error?.message ||
            data?.message ||
            `Error ${response.status} al llamar GenAI`;
        throw new Error(detail);
    }

    const text = data?.choices?.[0]?.message?.content;
    return text?.trim() || 'No pude generar una respuesta. Intenta otra pregunta.';
}
