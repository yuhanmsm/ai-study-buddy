from pydantic import BaseModel

class ChatRequest(BaseModel):
    question: str

class Message(BaseModel):
    role: str
    text: str
