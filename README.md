# FastAPI Video Player Demo

This small demo runs a FastAPI server that serves a single page with a Tailwind-styled video player.

How to run (assuming dependencies are installed):

```bash
python3 -m uvicorn main:app --reload --port 8000
```

Open http://127.0.0.1:8000 in your browser. Use the "Load sample" button or choose a local video file.

Notes:
- Tailwind is loaded via the Play CDN for quick development. Replace with a compiled build for production.
- Static files are served from `/static`.
