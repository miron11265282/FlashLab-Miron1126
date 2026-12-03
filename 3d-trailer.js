// Flash Lab trailer plays on the 3D phone screen; the button opens it with sound.
(function(){
var v=document.createElement('video');v.src='img/trailer.mp4';v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';
var c=document.createElement('canvas');c.width=1260;c.height=600;var x=c.getContext('2d');window.WCANVAS=c;x.fillStyle='#000';x.fillRect(0,0,1260,600);
var sec=document.getElementById('trailer'),on=false;
function tick(){if(!on)return;if(v.readyState>=2){x.drawImage(v,0,0,1260,600);window.WDIRTY=1}requestAnimationFrame(tick)}
if('IntersectionObserver' in window&&sec)new IntersectionObserver(function(es){es.forEach(function(e){on=e.isIntersecting;if(on){v.play().catch(function(){});tick()}else v.pause()})},{threshold:.2}).observe(sec);
})();
