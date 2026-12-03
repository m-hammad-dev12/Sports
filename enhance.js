(()=>{
const $ = id => document.getElementById(id);
const video = $('heroVideo');
const videoToggle = $('videoToggle');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function showPlaybackState(){
  const playing = !video.paused;
  videoToggle.classList.toggle("is-playing", playing);
  videoToggle.setAttribute("aria-label", playing ? "Pause background video" : "Play background video");
}
function respectMotionPreference(){
  if (!reduceMotion.matches) return;
  video.autoplay = false;
  video.pause();
}
videoToggle.addEventListener("click", () => {
  if (video.paused) video.play().catch(showPlaybackState);
  else video.pause();
});
video.addEventListener("play", showPlaybackState);
video.addEventListener("pause", showPlaybackState);
reduceMotion.addEventListener("change", respectMotionPreference);
respectMotionPreference();
showPlaybackState();
document.querySelectorAll('.send-wa').forEach(b=>b.onclick=()=>{const text=$(b.dataset.message).value.trim();if(!text)return;const number=window.AR_CONFIG.whatsapp;if(!/^\d{8,15}$/.test(number)){alert('WhatsApp contact is not configured. Copy your review instead.');return}window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`,'_blank','noopener')});
const info=document.createElement('section');info.className='section grey';info.id='manufacturing';info.innerHTML='<div class="wrap"><div class="sec-head"><div><h2>From design to delivery</h2><p>Manufacturing and quality requirements are agreed with AR Sports before production.</p></div></div><div class="process-grid"><article><img class="card-image card-photo" src="assets/products/a16680cbc5ee08a0.webp" alt="" loading="lazy" decoding="async"/><h3>01 / Artwork</h3><p>Confirm colours, logos and player details.</p></article><article><img class="card-image card-photo" src="assets/products/413baf9f5c04fc64.webp" alt="" loading="lazy" decoding="async"/><h3>02 / Specifications</h3><p>Agree fabric, fit, printing and quantities.</p></article><article><img class="card-image card-photo" src="assets/products/832d20859ed3e077.webp" alt="" loading="lazy" decoding="async"/><h3>03 / Production</h3><p>Confirm production schedule and delivery terms.</p></article><article id="quality"><img class="card-image card-photo" src="assets/products/0063d17b785897e3.webp" alt="" loading="lazy" decoding="async"/><h3>04 / Quality review</h3><p>Request checks for sizing, print alignment and finishing.</p></article></div></div>';document.querySelector('#customize').before(info);
})();
