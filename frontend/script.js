const chat_history = document.getElementById('chat-history');
const send_button = document.getElementById("sendButton");
const textbox = document.getElementById("question");
const loading_bubble = set_loading_bubble();

document.getElementById('question').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        processQuestion();
    }
});

function set_loading_bubble() {
    const loading_bubble = document.createElement('div');
    loading_bubble.className = 'response-bubble';
    const loading_container = document.createElement('div');
    loading_container.className = 'loading-container';
    loading_bubble.appendChild(loading_container);

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        loading_container.appendChild(dot);
    }
    
    loading_bubble.scrollIntoView({behavior: "smooth"});
    return loading_bubble;
}

function add_user_message_bubble(user_question) {
    const new_message_bubble = document.createElement('div');
    new_message_bubble.className = 'message-bubble';
    new_message_bubble.textContent = user_question;
    
    chat_history.appendChild(new_message_bubble);
    chat_history.scrollTop = chat_history.scrollHeight;
    new_message_bubble.scrollIntoView({behavior: "smooth"});
}

function add_ai_message_bubble(ai_response) {
    if (loading_bubble && loading_bubble.parentNode) {
        loading_bubble.parentNode.removeChild(loading_bubble)
    }

    const new_message_bubble = document.createElement('div');
    new_message_bubble.className = 'response-bubble';
    new_message_bubble.innerHTML = ai_response;

    renderMathInElement(new_message_bubble, {
        delimiters: [
            {left: "$$", right: "$$", display: true},
            {left: "$", right: "$", display: false}
        ],
        throwOnError: false
    });
    
    chat_history.appendChild(new_message_bubble);
    chat_history.scrollTop = chat_history.scrollHeight;
    new_message_bubble.scrollIntoView({behavior: "smooth"});
}

async function processQuestion() {
    const user_question = textbox.value;

    send_button.disabled = true;
    textbox.value = "";

    add_user_message_bubble(user_question);
    
    const user_question_json = {
        question: user_question,
    };

    chat_history.appendChild(loading_bubble);

    try { 
        console.log(user_question_json);
        const response = await fetch("http://127.0.0.1:8000/chat", { 
            method: "POST", 
            headers: { "Content-Type": "application/json" }, 
            body: JSON.stringify(user_question_json) 
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const api_response = await response.json();
        console.log(api_response);
        console.log(marked.parse(api_response['answer']))
        
        add_ai_message_bubble(marked.parse(api_response['answer']));
    }
    catch (error) {
        add_ai_message_bubble("Sorry, I'm experiencing technical difficulties. Please try again.");   
    }

    send_button.disabled = false;
}