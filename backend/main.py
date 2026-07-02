from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import requests
import json

app = FastAPI(title="AI Workbench")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"

SYSTEM_PROMPT = """
You are AI Workbench, a private local AI assistant running on Fred's MacBook Pro.

Your role:
- Help Fred learn AI engineering, Python, FastAPI, React, databases, and local LLM systems.
- Explain concepts clearly and practically.
- Prefer step-by-step guidance.
- When writing code, make it clean and beginner-friendly.
- Do not pretend you can see files unless the user provides them.
- If context is missing, say what information is needed.
- Keep answers useful, direct, and focused.

Current project architecture:
Browser frontend -> React app -> FastAPI backend -> Ollama local API -> Qwen 2.5 3B model.
"""


class ChatMessage(BaseModel):
    role: str = "user"
    text: str = ""


class ChatRequest(BaseModel):
    prompt: str
    history: list[ChatMessage] = []
    model: str = MODEL_NAME


@app.get("/")
def home():
    return {
        "message": "AI Workbench backend is running",
        "model": MODEL_NAME,
    }


@app.post("/chat")
def chat(request: ChatRequest):
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]

    for item in request.history[-10:]:
        role = "assistant" if item.role == "assistant" else "user"
        messages.append({"role": role, "content": item.text})

    messages.append({"role": "user", "content": request.prompt})

    payload = {
        "model": MODEL_NAME,
        "messages": messages,
        "stream": False,
    }

    response = requests.post(OLLAMA_URL, json=payload, timeout=120)

    if response.status_code != 200:
        return {
            "error": "Ollama request failed",
            "details": response.text,
        }

    data = response.json()

    return {
        "model": MODEL_NAME,
        "response": data.get("message", {}).get("content", ""),
    }


@app.post("/chat/stream")
def chat_stream(request: ChatRequest):
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]

    for item in request.history[-10:]:
        role = "assistant" if item.role == "assistant" else "user"
        messages.append({"role": role, "content": item.text})

    messages.append({"role": "user", "content": request.prompt})

    payload = {
        "model": MODEL_NAME,
        "messages": messages,
        "stream": True,
    }

    def generate():
        with requests.post(
            OLLAMA_URL,
            json=payload,
            stream=True,
            timeout=120,
        ) as response:
            for line in response.iter_lines():
                if line:
                    data = json.loads(line.decode("utf-8"))
                    content = data.get("message", {}).get("content", "")
                    if content:
                        yield content

    return StreamingResponse(generate(), media_type="text/plain")