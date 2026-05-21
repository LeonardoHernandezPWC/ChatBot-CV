import {preguntarGemini, tieneGeminiConfigurado} from './gemini';
import {preguntarGenaiPwc, tieneGenaiPwcConfigurado} from './genaiPwc';

export function tieneIaConfigurada() {
    return tieneGenaiPwcConfigurado() || tieneGeminiConfigurado();
}

export function proveedorIaActivo() {
    if (tieneGenaiPwcConfigurado()) return 'PwC GenAI';
    if (tieneGeminiConfigurado()) return 'Gemini';
    return null;
}

export async function preguntarIa(pregunta, datosCV) {
    if (tieneGenaiPwcConfigurado()) {
        return preguntarGenaiPwc(pregunta, datosCV);
    }
    if (tieneGeminiConfigurado()) {
        return preguntarGemini(pregunta, datosCV);
    }
    throw new Error('NO_API_KEY');
}
