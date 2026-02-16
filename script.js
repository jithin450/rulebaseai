document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // Function to add a message to the chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
        messageDiv.textContent = text;
        chatBox.appendChild(messageDiv);

        // Auto-scroll to bottom
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Function to generate a response based on rules
    function getBotResponse(input) {
        // Convert input to lowercase for case-insensitive matching
        const lowerInput = input.toLowerCase().trim();

        if (lowerInput === "") {
            return "Please type something.";
        } else if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
            return "Hello! How can I help you today?";
        } else if (lowerInput.includes("how are you")) {
            return "I'm just a bot, but I'm doing great! How about you?";
        } else if (lowerInput.includes("name") || lowerInput.includes("who are you")) {
            return "I am a simple rule-based chatbot created for an internship task.";
        } else if (lowerInput.includes("time")) {
            return "I can't tell the exact time, but you can check your device's clock!";
        } else if (lowerInput.includes("date")) {
            return "I don't have a calendar, but today is a great day!";
        } else if (lowerInput.includes("joke")) {
            return "Why did the scarecrow win an award? Because he was outstanding in his field!";
        } else if (lowerInput.includes("who created you") || lowerInput.includes("author") || lowerInput.includes("made you")) {
            return "I was created by a developer as a simple rule-based chatbot.";
        } else if (lowerInput.includes("thank") || lowerInput.includes("thanks")) {
            return "You're welcome! Happy to help.";
        } else if (lowerInput.includes("help")) {
            return "I can answer simple questions. Try asking 'What is your name?', 'Tell me a joke', or saying 'Hello'.";
        } else if (lowerInput.includes("bye") || lowerInput.includes("goodbye")) {
            return "Goodbye! Have a nice day!";
        } else {
            return "Sorry, I didn't understand that. Try typing 'help' to see what I can do.";
        }
    }

    // Function to handle sending message
    function handleSendMessage() {
        const text = userInput.value;
        if (text.trim() === "") return;

        // 1. Add User Message
        addMessage(text, 'user');
        userInput.value = '';

        // 2. Simulate Bot Thinking (optional small delay for realism, here instant for simplicity)
        setTimeout(() => {
            const botResponse = getBotResponse(text);
            addMessage(botResponse, 'bot');
        }, 500);
    }

    // Event Listeners
    sendBtn.addEventListener('click', handleSendMessage);

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
});
