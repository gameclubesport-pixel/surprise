const p=['photo1.jpg','photo2.jpg','photo3.jpg','photo4.jpg','photo5.jpg'];
let i=0;
gift.onclick=()=>{intro.style.display='none';gallery.style.display='flex';
setInterval(()=>{i=(i+1)%p.length;img.src=p[i];},3000)};