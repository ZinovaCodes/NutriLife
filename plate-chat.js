var plateChat = document.createElement("details");
plateChat.className = "plate-chat";

plateChat.innerHTML = `
    <summary>◇ Plate Chat</summary>

    <div class="chat-panel">
        <h2>Plate Chat</h2>

        <div id="chat-messages" role="log">
            <p>Hi! Try asking “How do I build a plate?” or “Where do I set my goals?”</p>
        </div>

        <form id="chat-form">
            <label for="chat-question">Your question</label>

            <div class="chat-input-row">
                <input id="chat-question" type="text" maxlength="150" required>
                <button type="submit">Send</button>
            </div>
        </form>
    </div>
`;

document.body.appendChild(plateChat);

var chatForm = document.getElementById("chat-form");
var chatQuestion = document.getElementById("chat-question");
var chatMessages = document.getElementById("chat-messages");

function getChatReply(question) {
    question = question.toLowerCase();

    if (question.includes("goal") || question.includes("bmi")) {
        return "Go to Goals & Preferences to choose a goal or find the BMI calculator.";
    }

    if (question.includes("routine") || question.includes("save")) {
        return "My Routine is where you’ll review your saved meals for the day.";
    }

    if (question.includes("recipe") || question.includes("explorer")) {
        return "Go to Food Explorer to browse foods and recipe ideas.";
    }

    if (question.includes("plate") || question.includes("calorie") ||
        question.includes("meal")) {
        return "Go to Build My Day, choose a meal, and add foods to your plate. The builder will show the estimated calories as you change portions.";
    }

    return "Try asking about building a plate, setting goals, finding recipes, or reviewing your routine.";
}

function addChatMessage(text, style) {
    var message = document.createElement("p");
    message.className = style;
    message.textContent = text;
    chatMessages.appendChild(message);
}

chatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var question = chatQuestion.value.trim();

    if (question === "") {
        return;
    }

    addChatMessage(question, "chat-user");
    addChatMessage(getChatReply(question), "chat-reply");

    chatQuestion.value = "";
    chatQuestion.focus();
    chatMessages.scrollTop = chatMessages.scrollHeight;
});