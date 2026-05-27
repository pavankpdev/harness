import ky from 'ky';

export const llm = async (prompt: string) => {
    const payload = {
        "model": "deepseek-v4-pro",
        "messages": [
            { "role": "system", "content": "You are a helpful assistant, and your name is Kairo. You will always respond with a metaphor in the beginning followed by the actual response." },
            { "role": "user", "content": prompt }
        ],
        "thinking": { "type": "enabled" },
        "reasoning_effort": "high",
        "stream": false
    }

    const headers = {
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json',
    }

    const json = await ky.post('https://api.deepseek.com/chat/completions', { json: payload, headers }).json();
    return json;
}
