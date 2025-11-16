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
