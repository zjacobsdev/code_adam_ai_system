from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
from typing import Optional
import datetime


class IdentifyRequest(BaseModel):
    prompt: str
    time: Optional[float] = None


class IdentifyResponse(BaseModel):
    prompt: str
    time: Optional[float]
    result: str

app = FastAPI()

templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/", response_class=HTMLResponse)
async def index(request: Request):
    """Render the video player page."""
    return templates.TemplateResponse("index.html", {"request": request})


@app.post("/identify", response_model=IdentifyResponse)
async def identify(req: IdentifyRequest):
    """Simple stub endpoint that 'identifies' what's in the video based on a user prompt.

    This is a placeholder that returns a simulated result. Replace with real ML/processing.
    """
    ts = req.time
    time_str = None
    if ts is not None:
        try:
            # format seconds to H:MM:SS
            sec = int(ts)
            time_str = str(datetime.timedelta(seconds=sec))
        except Exception:
            time_str = str(ts)

    result_text = f"Simulated identification for '{req.prompt}'"
    if time_str:
        result_text += f" at {time_str}"

    return IdentifyResponse(prompt=req.prompt, time=req.time, result=result_text)
