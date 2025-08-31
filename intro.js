(function(){
  const audio = document.getElementById('introAudio');
  const startBtn = document.getElementById('startBtn');
  let fallbackTimer = null;
  function armFallback(){
    clearTimeout(fallbackTimer);
    const ms = isFinite(audio.duration) && audio.duration>0 ? Math.ceil(audio.duration*1000)+1000 : 45000;
    fallbackTimer = setTimeout(()=>{ window.location.href='traits.html'; }, ms);
  }
  async function startPlayback(){
    startBtn.hidden = true;
    try { await audio.play(); } catch(_) { startBtn.hidden=false; return; }
    armFallback();
  }
  async function tryAutoplay(){
    try { await audio.play(); armFallback(); }
    catch(e){
      startBtn.hidden=false;
      startBtn.addEventListener('click', startPlayback, { once:true });
      document.addEventListener('click', function onAny(){ if(!startBtn.hidden) startPlayback(); document.removeEventListener('click', onAny); }, { once:true });
    }
  }
  audio.addEventListener('ended', ()=>{ clearTimeout(fallbackTimer); window.location.href='traits.html'; });
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', tryAutoplay); else tryAutoplay();
  audio.addEventListener('loadedmetadata', ()=>{ if(!audio.paused) armFallback(); });
})();