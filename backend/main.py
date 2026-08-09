from fastapi import FastAPI
#from fastapi.responses import FileResponse
#from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from models import *
import ai

app = FastAPI()

interaction_history = []
conversation_history = []

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "This site is working!"}


@app.post("/chat")
def test_response(request: ChatRequest):
    user_question = request.question

    content = [{"type": "text", "text": user_question}]
    user_input = {"type": "user_input", "content": content}

    interaction_history.append(user_input)
    conversation_history.append(Message(role="user", text=user_question))

    response = ai.ask_ai(interaction_history)

    for step in response.steps:
        interaction_history.append(step.model_dump())

    ai_response = response.steps[-1].content[0].text
    
    conversation_history.append(Message(role="model", text=ai_response))

    return {"answer": ai_response}
