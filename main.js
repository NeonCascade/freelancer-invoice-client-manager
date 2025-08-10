import { clients, invoices } from './data.js';
import { $ } from './utils.js';

function updateDashboard(){
  $('#clientCount').textContent  = clients.length;
  $('#invoiceCount').textContent = invoices.length;
  $('#totalRevenue').textContent = '$' + invoices.reduce((sum,inv)=>sum+ +inv.amount, 0).toFixed(2);
  const paid   = invoices.filter(i=>i.paid).length;
  const unpaid = invoices.length - paid;
  $('#paidStatus').textContent = `${paid} / ${unpaid}`;
}

async function loadQuote(){
  try{
    const res = await fetch('./data/quotes.json');
    const quotes = await res.json();
    const {text, author} = quotes[Math.floor(Math.random()*quotes.length)];
    $('#quoteText').textContent = text;
    $('#quoteAuthor').textContent = author || 'Unknown';
  }catch(err){
    $('#quoteText').textContent = 'Stay hungry, stay foolish.';
    $('#quoteAuthor').textContent = 'Steve Jobs';
  }
}

/* PARTICLE CANVAS */
(function(){
  const cvs = $('#particles');
  const ctx = cvs.getContext('2d');
  let W,H;
  function resize(){ W=cvs.width=innerWidth; H=cvs.height=innerHeight; }
  window.addEventListener('resize', resize); resize();
  const particles = Array.from({length:60},()=>({
    x:Math.random()*W, y:Math.random()*H,
    vx:(Math.random()-.5)*.5, vy:(Math.random()-.5)*.5,
    r:Math.random()*2+1
  }));
  function animate(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='#0ff3';
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

updateDashboard();
loadQuote();