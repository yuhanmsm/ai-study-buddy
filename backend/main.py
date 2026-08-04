from fastapi import FastAPI
#from fastapi.responses import FileResponse
#from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from models import ChatRequest
import ai
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#app.mount("../frontend", StaticFiles(directory="static"), name="static")
#HTML_FILE = os.path.join("static", "../frontend/main.html")


@app.get("/")
def root():
    #return FileResponse(HTML_FILE)
    return {"message": "This site is working!"}


@app.post("/chat")
def test_response(request: ChatRequest):
    #items.append(item)
    response = ai.ask_ai(request.question)
    return {"answer": response}
