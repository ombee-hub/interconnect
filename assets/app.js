(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* scroll reveal */
  var revs = document.querySelectorAll('.reveal');
  if(revs.length){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.14});
    revs.forEach(function(el){ io.observe(el); });
  }

  /* live telemetry (home) */
  if(!reduce){
    var lat=document.querySelector('[data-tick="lat"]'), thr=document.querySelector('[data-tick="thr"]');
    if(lat||thr){
      setInterval(function(){
        if(lat){ lat.innerHTML=(0.7+Math.random()*0.6).toFixed(1)+'<small> ms</small>'; }
        if(thr){ thr.innerHTML=(38+Math.floor(Math.random()*9))+'<small> Gb/s</small>'; }
      },1800);
    }
  }

  /* hero fiber network (home only) */
  var c=document.getElementById('net');
  if(!c) return;
  var ctx=c.getContext('2d'), W,H,DPR,nodes=[],edges=[],pulses=[];
  function size(){ DPR=Math.min(window.devicePixelRatio||1,2); W=c.clientWidth; H=c.clientHeight; c.width=W*DPR; c.height=H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }
  function build(){
    nodes=[];edges=[];pulses=[];
    var n=Math.max(26,Math.round(W*H/42000));
    for(var i=0;i<n;i++){ nodes.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*0.12,vy:(Math.random()-.5)*0.12,r:Math.random()<0.12?2.2:1.2}); }
    for(var a=0;a<nodes.length;a++){ for(var b=a+1;b<nodes.length;b++){ var dx=nodes[a].x-nodes[b].x,dy=nodes[a].y-nodes[b].y,d=Math.hypot(dx,dy); if(d<150){edges.push([a,b]);} } }
  }
  function spawnPulse(){ if(!edges.length)return; pulses.push({e:edges[Math.floor(Math.random()*edges.length)],t:0,sp:0.006+Math.random()*0.01}); }
  var last=0;
  function frame(ts){
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<nodes.length;i++){ var nd=nodes[i];nd.x+=nd.vx;nd.y+=nd.vy; if(nd.x<0||nd.x>W)nd.vx*=-1; if(nd.y<0||nd.y>H)nd.vy*=-1; }
    for(var k=0;k<edges.length;k++){ var e=edges[k],p=nodes[e[0]],q=nodes[e[1]],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy),al=Math.max(0,1-d/150)*0.22; ctx.strokeStyle='rgba(70,100,140,'+al+')'; ctx.lineWidth=1; ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke(); }
    for(var j=0;j<nodes.length;j++){ var m=nodes[j]; ctx.fillStyle='rgba(40,70,110,'+(m.r>2?0.5:0.3)+')'; ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,6.2832);ctx.fill(); }
    for(var u=pulses.length-1;u>=0;u--){ var pl=pulses[u];pl.t+=pl.sp; if(pl.t>=1){pulses.splice(u,1);continue;} var A=nodes[pl.e[0]],B=nodes[pl.e[1]],x=A.x+(B.x-A.x)*pl.t,y=A.y+(B.y-A.y)*pl.t; var g=ctx.createRadialGradient(x,y,0,x,y,9); g.addColorStop(0,'rgba(255,150,90,0.9)');g.addColorStop(.5,'rgba(255,94,91,0.45)');g.addColorStop(1,'rgba(255,94,91,0)'); ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,9,0,6.2832);ctx.fill(); ctx.fillStyle='rgba(255,205,150,0.95)';ctx.beginPath();ctx.arc(x,y,1.8,0,6.2832);ctx.fill(); }
    if(ts-last>520){spawnPulse();last=ts;}
    if(pulses.length<3)spawnPulse();
    requestAnimationFrame(frame);
  }
  size();build();
  window.addEventListener('resize',function(){size();build();});
  if(reduce){
    for(var k=0;k<edges.length;k++){var e=edges[k],p=nodes[e[0]],q=nodes[e[1]];ctx.strokeStyle='rgba(70,100,140,0.16)';ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
    for(var j=0;j<nodes.length;j++){var m=nodes[j];ctx.fillStyle='rgba(40,70,110,0.38)';ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,6.2832);ctx.fill();}
  } else { requestAnimationFrame(frame); }
})();
