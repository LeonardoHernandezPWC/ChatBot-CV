const {createProxyMiddleware} = require('http-proxy-middleware');

/**
 * Evita CORS en desarrollo: el navegador llama a /api/genai/...
 * y este proxy reenvía al host GenAI de PwC con la API key en el servidor.
 *
 * Requiere en .env:
 *   GENAI_PROXY_TARGET=https://tu-url-base-del-swagger
 *   GENAI_API_KEY=sk-...
 *   REACT_APP_GENAI_USE_PROXY=true
 */
module.exports = function (app) {
    const target = process.env.GENAI_PROXY_TARGET;
    const apiKey = process.env.GENAI_API_KEY;

    if (!target || !apiKey) {
        return;
    }

    app.use(
        '/api/genai',
        createProxyMiddleware({
            target: target.replace(/\/+$/, ''),
            changeOrigin: true,
            secure: false,
            pathRewrite: {'^/api/genai': ''},
            onProxyReq(proxyReq) {
                proxyReq.setHeader('Authorization', `Bearer ${apiKey}`);
            },
        }),
    );
};
