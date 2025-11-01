const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');


sendBtn.addEventListener('click', async () => {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage('You', message);
    userInput.value = '';

    // Show loader
    const loaderElement = appendMessage('Bot', '...');
    
    // Get AI response
    const response = await getAIResponse(message);
    
    // Replace loader with actual response
    loaderElement.innerHTML = `<strong>Bot:</strong> ${response}`;
    chatBox.scrollTop = chatBox.scrollHeight;
});


function appendMessage(sender, message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    if (sender === 'You') messageElement.classList.add('user-message');
    else messageElement.classList.add('bot-message');

    messageElement.innerHTML = `<strong>${sender}:</strong> ${message}`;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement; // Return element for updating later
}

async function getAIResponse(message) {
    const apiKey = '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'; // Add your API key here
    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "qwen/qwen-plus-2025-07-28",
                messages: [{ role: 'user', content: message }]
            })
        });
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error(error);
        return "Sorry, something went wrong!";
    }
}