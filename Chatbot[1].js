const toggleBtn = document.getElementById("chatbot-toggle");
const chatbot = document.getElementById("chatbot");
const closeBtn = document.getElementById("close-btn");
const chatBody = document.getElementById("chat-body");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const quickReplies = document.getElementById("quick-replies");

let step = "greet";

/* Toggle Chat */
toggleBtn.onclick = () => {
    chatbot.style.display = "flex";
    if (chatBody.children.length === 0) {
        botMessage("Hi 👋 I’m AmplifyBot. What’s your name?");
    }
};

closeBtn.onclick = () => {
    chatbot.style.display = "none";
};

/* Send Message */
sendBtn.onclick = sendMessage;
userInput.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;
    userMessage(text);
    userInput.value = "";
    setTimeout(() => botReply(text), 600);
}

/* Messages */
function botMessage(text) {
    const div = document.createElement("div");
    div.className = "message bot";
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function userMessage(text) {
    const div = document.createElement("div");
    div.className = "message user";
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

/* Bot Logic */
function botReply(text) {
    if (step === "greet") {
        botMessage(`Nice to meet you, ${text}! 😊 What can I help you with?`);
        step = "chat";
        return;
    }

    text = text.toLowerCase();

    if (text.includes("price")) {
        botMessage("Our pricing starts from ₹999/month 💰");
    } else if (text.includes("support")) {
        botMessage("You can contact support at support@amplifyease.com");
    } else if (text.includes("sales")) {
        botMessage("Our sales team will reach out shortly 📞");
    } else {
        botMessage("Thanks for your message! We’ll get back to you soon.");
    }
}

/* Quick Replies */
quickReplies.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
        userMessage(e.target.textContent);
        setTimeout(() => botReply(e.target.textContent), 500);
    }
});