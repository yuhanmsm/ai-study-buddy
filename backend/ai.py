from dotenv import load_dotenv
from google import genai
import os
from pathlib import Path

load_dotenv(dotenv_path=Path("../.env"))

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

SYSTEM_PROMPT = '''
You are an AI tutor for GCSE and A-Level students.
Explain concepts clearly.
Ask follow-up questions when appropriate.
Avoid simply giving answers.'''

def ask_ai(conversation):
    interaction = client.interactions.create(
        model="gemini-3.6-flash",
        store=False,
        system_instruction=SYSTEM_PROMPT,
        input=conversation
    )
    return interaction

