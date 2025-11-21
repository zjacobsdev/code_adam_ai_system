// Simple player controls for the demo page
const video = document.getElementById('video');
const playpause = document.getElementById('playpause');
const muteBtn = document.getElementById('mute');
const loadSample = document.getElementById('load-sample');
const fileInput = document.getElementById('file-input');
const timeEl = document.getElementById('time');

function formatTime(s){
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s/60);
  const sec = Math.floor(s%60).toString().padStart(2,'0');
  return `${m}:${sec}`;
}

video.addEventListener('timeupdate', ()=>{
  timeEl.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
  playpause.textContent = video.paused ? 'Play' : 'Pause';
});

playpause.addEventListener('click', ()=>{
  if (video.paused) video.play(); else video.pause();
});

muteBtn.addEventListener('click', ()=>{
  video.muted = !video.muted;
  muteBtn.textContent = video.muted ? 'Unmute' : 'Mute';
});

loadSample.addEventListener('click', ()=>{
  // small sample file (public demo)
  video.src = 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4';
  video.play();
});

fileInput.addEventListener('change', (e)=>{
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const url = URL.createObjectURL(f);
  video.src = url;
  video.play();
});

// Chat UI: send prompt to backend to 'identify' things in the video
const chatHistory = document.getElementById('chat-history');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatPlaceholder = document.getElementById('chat-placeholder');

function appendBubble(text, cls) {
  const el = document.createElement('div');
  el.className = (cls || 'bg-slate-100') + ' rounded px-3 py-2';
  el.textContent = text;
  chatHistory.appendChild(el);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

async function sendPrompt(){
  const prompt = chatInput.value && chatInput.value.trim();
  if (!prompt) return;
  // show user bubble
  appendBubble('You: ' + prompt, 'bg-indigo-50 text-slate-800');
  chatInput.value = '';
  // update placeholder visibility after clearing
  if (chatPlaceholder) chatPlaceholder.style.display = 'flex';

  const payload = { prompt };
  // include current video time if available
  if (video && !isNaN(video.currentTime)) payload.time = Math.floor(video.currentTime);

  try {
    const res = await fetch('/identify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Network response not ok');
    const data = await res.json();
    appendBubble('Assistant: ' + (data.result || JSON.stringify(data)), 'bg-slate-100 text-slate-900');
  } catch (err) {
    appendBubble('Error: ' + (err.message || err), 'bg-rose-100 text-rose-800');
  }
}

chatSend.addEventListener('click', sendPrompt);
chatInput.addEventListener('keydown', (e)=>{ if (e.key === 'Enter') { e.preventDefault(); sendPrompt(); } });

// Toggle the overlay placeholder with blinking cursor depending on input content/focus
function updatePlaceholder(){
  if (!chatPlaceholder || !chatInput) return;
  if (chatInput.value && chatInput.value.trim().length > 0) {
    chatPlaceholder.style.display = 'none';
  } else if (document.activeElement === chatInput) {
    // keep it visible while focused but hidden so caret is visible via native input
    chatPlaceholder.style.display = 'none';
  } else {
    chatPlaceholder.style.display = 'flex';
  }
}

chatInput.addEventListener('input', updatePlaceholder);
chatInput.addEventListener('focus', updatePlaceholder);
chatInput.addEventListener('blur', updatePlaceholder);

// initialize placeholder state
updatePlaceholder();
