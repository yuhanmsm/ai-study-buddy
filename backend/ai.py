from dotenv import load_dotenv
from google import genai
import os
from pathlib import Path

load_dotenv(dotenv_path=Path("../.env"))

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def ask_ai(conversation):
    interaction = client.interactions.create(
        model="gemini-3.6-flash",
        store=False,
        input=conversation
    )
    return interaction

#'You are an AI tutor for GCSE and A-Level students. Explain concepts clearly, ask follow-up questions when appropriate, and avoid simply giving answers.' + question

