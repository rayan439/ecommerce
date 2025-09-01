
    // Countdown to a date 10 days from now
    const end = new Date(Date.now() + 10*24*60*60*1000);
    const ids = {d:document.getElementById('tDays'),h:document.getElementById('tHours'),m:document.getElementById('tMins'),s:document.getElementById('tSecs')};
    setInterval(()=>{
      const diff = Math.max(0, end - new Date());
      const d = Math.floor(diff/(1000*60*60*24));
      const h = Math.floor((diff/(1000*60*60))%24);
      const m = Math.floor((diff/(1000*60))%60);
      const s = Math.floor((diff/1000)%60);
      ids.d.textContent = String(d).padStart(2,'0');
      ids.h.textContent = String(h).padStart(2,'0');
      ids.m.textContent = String(m).padStart(2,'0');
      ids.s.textContent = String(s).padStart(2,'0');
    }, 1000);

    // Horizontal scroller controls
    const row = document.getElementById('flashRow');
    document.getElementById('prevFS').addEventListener('click',()=>row.scrollBy({left:-300,behavior:'smooth'}));
    document.getElementById('nextFS').addEventListener('click',()=>row.scrollBy({left:300,behavior:'smooth'}));