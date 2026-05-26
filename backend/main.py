from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(title="Music Recommender")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

class MusicInput(BaseModel):
    song_or_artist: str

@app.get("/")
def home():
    return {"message": "Music Recommender API is running!"}

@app.post("/recommend")
def recommend(input: MusicInput):
    prompt = f"""You are a music expert who knows underground and underrated music.
    
The user loves: {input.song_or_artist}

Recommend 5 underrated and lesser known songs they will love.

For each song return:
- song_name
- artist
- genre
- why_underrated
- why_youll_love_it
- mood

Return ONLY a JSON array. No explanation. No markdown. Just raw JSON."""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1500
    )
    
    import json
    raw = response.choices[0].message.content.strip()
    try:
        start = raw.find('[')
        end = raw.rfind(']') + 1
        songs = json.loads(raw[start:end])
    except:
        songs = []
    
    return {"songs": songs, "based_on": input.song_or_artist}