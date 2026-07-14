let handler;

function getHandler() {
    if (handler) return handler;
    
    const https = require('https');
    
    handler = async function(event, context) {
        if (event.httpMethod !== 'POST') {
            return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
        }

        let body;
        try {
            body = JSON.parse(event.body || '{}');
        } catch (e) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
        }

        const { messages, model } = body;

        if (!messages || !model) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Missing messages or model' }) };
        }

        const postData = JSON.stringify({
            model: model,
            messages: messages,
            temperature: 0.7
        });

        const apiKey = process.env.OPENROUTER_API_KEY;
        
        if (!apiKey) {
            resolve({ statusCode: 500, body: JSON.stringify({ error: 'API key not configured' }) });
            return;
        }

        const options = {
            hostname: 'openrouter.ai',
            path: '/api/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                'Content-Length': Buffer.byteLength(postData),
                'HTTP-Referer': event.headers.origin || '',
                'X-Title': 'MTC AI Assistant'
            }
        };

        return new Promise((resolve, reject) => {
            const apiReq = https.request(options, (apiRes) => {
                let data = '';
                apiRes.on('data', chunk => data += chunk);
                apiRes.on('end', () => {
                    try {
                        const parsed = JSON.parse(data);
                        resolve({ statusCode: 200, body: JSON.stringify(parsed) });
                    } catch (e) {
                        resolve({ statusCode: 500, body: JSON.stringify({ error: 'Failed to parse API response' }) });
                    }
                });
            });

            apiReq.on('error', (e) => {
                resolve({ statusCode: 500, body: JSON.stringify({ error: e.message }) });
            });

            apiReq.write(postData);
            apiReq.end();
        });
    };
    
    return handler;
}

exports.handler = getHandler();