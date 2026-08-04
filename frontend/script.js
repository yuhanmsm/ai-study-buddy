async function readQuestion() {
    const send_button = document.getElementById("sendButton");
    send_button.disabled = true;

    const user_question = document.getElementById("question").value;

    document.getElementById("message").textContent = user_question;
    
    const user_question_json = {
        question: user_question

    };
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
        
        document.getElementById('response').textContent = api_response['answer'];
        }
    catch (error) {
        document.getElementById('response').textContent = 
        "Sorry, I'm experiencing technical difficulties. \nPlease try again.";   
    }
    send_button.disabled = false;
}