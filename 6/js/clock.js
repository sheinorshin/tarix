/* The look of a site: each look file fills TS.look (clock, emblem), looks/icons gives its icon set. The 9th grade site has none and stays wooden. Everything flat, one light from above. */
TS.mat={
at:function(cx,cy,r,a){a=a*Math.PI/180;return [+(cx+r*Math.sin(a)).toFixed(2),+(cy-r*Math.cos(a)).toFixed(2)]},
g:function(id,a,b){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'},
c:function(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(e||'')+'/>'},
p:function(d,f,s,w,e){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+(w||1)+'"':'')+(e||'')+'/>'},
/* marks of the dial: big every hour, small every minute; the small ones go away on the little clock */
ticks:function(cx,cy,r,m,h,s){var M=TS.mat,a='',b='',i,p,q;for(i=0;i<60;i++){if(i%5&&m)continue;var o=i%5?s:h;if(!o)continue;p=M.at(cx,cy,r,i*6);q=M.at(cx,cy,r-o.l*(m?1.25:1)*r/40,i*6);if(i%5)b+='M'+p+'L'+q;else a+='M'+p+'L'+q}return (b?M.p(b,0,s.c,s.w):'')+M.p(a,0,h.c,h.w*(m?1.5:1),h.round?' stroke-linecap="round"':'')},
num:function(cx,cy,r,f,e,t){return t.map(function(n,i){if(!n)return '';var p=TS.mat.at(cx,cy,r,i*30);return '<text x="'+p[0]+'" y="'+p[1]+'" dy=".35em" text-anchor="middle" fill="'+f+'" '+e+'>'+n+'</text>'}).join('')},
paint:function(){var d=document.getElementById('mat');if(!TS.look){if(d)d.remove();return}if(!d){d=document.createElement('div');d.id='mat';document.body.insertBefore(d,document.body.firstChild)}d.innerHTML='<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><defs>'+TS.look.defs+'</defs></svg>'}
};
/* 6: fired clay with a turquoise glaze, the Middle Ages. Emblem: a Turkic balbal, a stone man who holds a cup in both hands */
TS.look=(function(){var M=TS.mat,c=M.c,p=M.p;
function hand(l,w,m){return '<path d="M-'+w*.55+' 9L-'+w+' 0 -'+w*.45+' -'+l+'H'+w*.45+'L'+w+' 0 '+w*.55+' 9Z" fill="#3c1c0d"'+(m?' stroke="#3c1c0d" stroke-width="1.600"':'')+'/>'}
return {n:6,defs:M.g('k1','#b8653c','#96441d')+M.g('k2','#7a3516','#8d4322'),
mark:'<path fill="currentColor" d="M12.200 2.600L16.400 1.800 20.300 3 21.800 6.200 21.200 10.600 19.400 13.200 23.300 14.600 24.600 18.200 24.200 24 23.300 30.500H8.900L7.700 24 7.500 17.800 8.900 14.500 12.800 13.200 10.800 10.400 10.300 6Z"/><path fill="none" stroke="var(--deep)" stroke-width="1.250" stroke-linecap="square" d="M12.600 6.300H14.900M17.200 6.300H19.500M16 6.300V9M14 11H18M10.200 17.200V21.600H13.200M22 17.200V21.600H18.800M8.800 26.500H23.300M16 26.500V29"/><path fill="var(--deep)" d="M13.300 17.600H18.700L17.700 20.500H16.800V22.700H18V24H14V22.700H15.200V20.500H14.300Z"/>',
art:'<path d="M29 97H111A7 7 0 0 0 118 90V11A7 7 0 0 0 111 4H29A7 7 0 0 0 22 11V90A7 7 0 0 0 29 97Z" fill="#7a3516"/><rect x="22" y="3" width="96" height="91.500" rx="7" fill="url(#k1)"/>'+p('M34 16.500H88M34 24H70',0,'#6b2f14',3,' stroke-linecap="round"')+p('M34 17.500H88M34 25H70',0,'#e0a077',.9,' stroke-linecap="round" opacity=".7"')+[34,48.500,63,77.500].map(function(y,i){return '<rect x="32" y="'+y+'" width="76" height="10.500" rx="5" '+(i===1?'fill="#3f7a4a"':'fill="#7a3516"')+'/>'}).join('')+p('M95.500 53.700l2.800 2.800 5-5.600',0,'#fff',2.200,' stroke-linecap="round" stroke-linejoin="round"'),
clock:{
body:'<ellipse cx="120" cy="152.500" rx="104" ry="3" fill="#43200f" opacity=".18"/><g class="cc-btn l">'+p('M58 24V14A5 5 0 0 1 63 9H75A5 5 0 0 1 80 14V24Z','#7a3516')+'</g><g class="cc-btn r">'+p('M160 24V14A5 5 0 0 1 165 9H177A5 5 0 0 1 182 14V24Z','#7a3516')+'</g>'+
p('M15 144V66C15 38 32 21 60 21H180C208 21 225 38 225 66V144Z','url(#k1)')+p('M16 64C16.500 38 33 22 60 22H180C207 22 223.500 38 224 64',0,'#dd9468',1.600,' opacity=".7"')+p('M9 143H231V149A3 3 0 0 1 228 152H12A3 3 0 0 1 9 149Z','#7a3516'),
mini:p('M4 104V44C4 22 18 9 40 9H64C86 9 100 22 100 44V104A6 6 0 0 1 94 110H10A6 6 0 0 1 4 104Z','url(#k1)'),
face:function(x,y,r,k,m){return c(x,y,r+5*k,'url(#k2)')+c(x,y,r,'#fdf5e6')+(m?'':c(x,y,r-1.500,'none',' stroke="#1c7a7e" stroke-width="1.200"'))+M.ticks(x,y,r-(m?3:3.600),m,{l:m?6:3.200,w:1.900,c:m?'#6b3216':'#6b3216'},{l:1.800,w:.7,c:'#a9825f'})+(m?'':M.num(x,y,r-12.200,'#43200f','font-family="Literata,serif" font-weight="600" font-size="9"',[12,1,2,3,4,5,6,7,8,9,10,11]))},
hands:function(m){return [hand(20,2.400,m),hand(31,1.800,m)]},pin:function(x,y,k){return c(x,y,2.800*k,'#1c7a7e')},flag:['#1c7a7e','#0f4c50']}};
})();
TS.look.ui={"topics":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M232,48H168a32,32,0,0,0-32,32v87.73a8.17,8.17,0,0,1-7.47,8.25,8,8,0,0,1-8.53-8V80A32,32,0,0,0,88,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,23.94,7.9,7.9,0,0,0,5.12,7.55A8,8,0,0,0,136,232a24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM208,168H168.27a8.17,8.17,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h39.73a8.17,8.17,0,0,1,8.25,7.47A8,8,0,0,1,208,168Zm0-32H168.27a8.17,8.17,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h39.73a8.17,8.17,0,0,1,8.25,7.47A8,8,0,0,1,208,136Zm0-32H168.27A8.17,8.17,0,0,1,160,96.53,8,8,0,0,1,168,88h39.73A8.17,8.17,0,0,1,216,95.47,8,8,0,0,1,208,104Z\"/></g>","mock":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M96,113.89,107.06,136H84.94ZM232,56V216a8,8,0,0,1-11.58,7.16L192,208.94l-28.42,14.22a8,8,0,0,1-7.16,0L128,208.94,99.58,223.16a8,8,0,0,1-7.16,0L64,208.94,35.58,223.16A8,8,0,0,1,24,216V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM135.16,156.42l-32-64a8,8,0,0,0-14.32,0l-32,64a8,8,0,0,0,14.32,7.16L76.94,152h38.12l5.78,11.58a8,8,0,1,0,14.32-7.16ZM208,128a8,8,0,0,0-8-8H184V104a8,8,0,0,0-16,0v16H152a8,8,0,0,0,0,16h16v16a8,8,0,0,0,16,0V136h16A8,8,0,0,0,208,128Z\"/></g>","terms":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M220.8,169.6A8,8,0,0,0,216,168h-8V64a32,32,0,0,0-32-32H40A32,32,0,0,0,8,64C8,77.61,18.05,85.54,19.2,86.4h0A7.89,7.89,0,0,0,24,88a8,8,0,0,0,4.87-14.33h0C28.83,73.62,24,69.74,24,64a16,16,0,0,1,32,0V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32C232,178.39,222,170.46,220.8,169.6ZM104,96h64a8,8,0,0,1,0,16H104a8,8,0,0,1,0-16Zm-8,40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Zm104,72H107.71A31.82,31.82,0,0,0,112,192a26.92,26.92,0,0,0-1.21-8h102a12.58,12.58,0,0,1,3.23,8A16,16,0,0,1,200,208Z\"/></g>","me":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z\"/></g>","out":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M124,216a12,12,0,0,1-12,12H48a12,12,0,0,1-12-12V40A12,12,0,0,1,48,28h64a12,12,0,0,1,0,24H60V204h52A12,12,0,0,1,124,216Zm108.49-96.49-40-40a12,12,0,0,0-17,17L195,116H112a12,12,0,0,0,0,24h83l-19.52,19.51a12,12,0,0,0,17,17l40-40A12,12,0,0,0,232.49,119.51Z\"/></g>","cloud":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M247.93,124.52C246.11,77.54,207.07,40,160.06,40A88.1,88.1,0,0,0,81.29,88.67h0A87.48,87.48,0,0,0,72,127.73,8.18,8.18,0,0,1,64.57,136,8,8,0,0,1,56,128a103.66,103.66,0,0,1,5.34-32.92,4,4,0,0,0-4.75-5.18A64.09,64.09,0,0,0,8,152c0,35.19,29.75,64,65,64H160A88.09,88.09,0,0,0,247.93,124.52Zm-50.27-6.86-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L144,148.69l42.34-42.35a8,8,0,0,1,11.32,11.32Z\"/></g>","find":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z\"/></g>","play":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.082) translate(-128 -128)\"><path d=\"M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z\"/></g>","list":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM117.66,149.66l-32,32a8,8,0,0,1-11.32,0l-16-16a8,8,0,0,1,11.32-11.32L80,164.69l26.34-26.35a8,8,0,0,1,11.32,11.32Zm0-64-32,32a8,8,0,0,1-11.32,0l-16-16A8,8,0,0,1,69.66,90.34L80,100.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM192,168H144a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-64H144a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Z\"/></g>","x":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z\"/></g>","left":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z\"/></g>","right":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z\"/></g>","repeat":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z\"/></g>","grid":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z\"/></g>","flag":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z\"/></g>","blank":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z\"/></g>","trash":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM112,168a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm0-120H96V40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Z\"/></g>","check":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z\"/></g>","paper":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z\"/></g>","home":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z\"/></g>","clock":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z\"/></g>","shuffle":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M240.49,175.51a12,12,0,0,1,0,17l-24,24a12,12,0,0,1-17-17L203,196h-2.09a76.17,76.17,0,0,1-61.85-31.83L97.38,105.78A52.1,52.1,0,0,0,55.06,84H32a12,12,0,0,1,0-24H55.06a76.17,76.17,0,0,1,61.85,31.83l41.71,58.39A52.1,52.1,0,0,0,200.94,172H203l-3.52-3.51a12,12,0,0,1,17-17Zm-95.62-72.62a12,12,0,0,0,16.93-1.13A52,52,0,0,1,200.94,84H203l-3.52,3.51a12,12,0,0,0,17,17l24-24a12,12,0,0,0,0-17l-24-24a12,12,0,0,0-17,17L203,60h-2.09a76,76,0,0,0-57.2,26A12,12,0,0,0,144.87,102.89Zm-33.74,50.22a12,12,0,0,0-16.93,1.13A52,52,0,0,1,55.06,172H32a12,12,0,0,0,0,24H55.06a76,76,0,0,0,57.2-26A12,12,0,0,0,111.13,153.11Z\"/></g>","bulb":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z\"/></g>","compare":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z\"/></g>","go":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z\"/></g>","plus":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z\"/></g>","chart":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z\"/></g>","star":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z\"/></g>","people":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z\"/></g>","factory":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M232,208h-8V136c0-.05,0-.09,0-.14s0-.29,0-.43,0-.28,0-.41a.76.76,0,0,0,0-.15l-15-105.13A16.08,16.08,0,0,0,193.06,16H174.94A16.08,16.08,0,0,0,159.1,29.74l-11.56,80.91L108.8,81.6A8,8,0,0,0,96,88v32L44.8,81.6A8,8,0,0,0,32,88V208H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM108,184H80a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm68,0H148a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm-5.33-56-8.53-6.4L174.94,32h18.12l13.72,96Z\"/></g>","wheat":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M208,56a87.52,87.52,0,0,0-31.84,6c-14.32-29.7-43.25-44.46-44.57-45.13a8,8,0,0,0-7.16,0C123.1,17.51,94.17,32.27,79.85,62A87.52,87.52,0,0,0,48,56a8,8,0,0,0-8,8v80a88.12,88.12,0,0,0,75.48,87.1,4,4,0,0,0,4.52-4V176.27a8.18,8.18,0,0,1,7.47-8.25,8,8,0,0,1,8.53,8v51.14a4,4,0,0,0,4.52,4A88.12,88.12,0,0,0,216,144V64A8,8,0,0,0,208,56Zm-88,93.46a88,88,0,0,0-64-37.09V72.44A72.1,72.1,0,0,1,120,144Zm8-42.1A88.61,88.61,0,0,0,94.16,69.11c9.21-19.21,26.4-31.33,33.84-35.9,7.45,4.58,24.63,16.7,33.84,35.9A88.61,88.61,0,0,0,128,107.36Zm72,5a88,88,0,0,0-64,37.09V144a72.1,72.1,0,0,1,64-71.56Z\"/></g>","pause":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z\"/></g>","mega":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M200,72H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48,48,0,0,0,200,72ZM179,207.89l0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z\"/></g>","shield":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.1) translate(-128 -128)\"><path d=\"M224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Z\"/></g>"};
/* Шахмат сағаты: a wooden chess clock.
   Left dial: time left, set so that the hand reaches 12 when time is over; the red flag is lifted
   during the last three minutes and falls at zero, as on a real clock.
   Right dial: time spent on the question in hand (or time used, in essays). */
(function(){
  var uid=0;
  function pol(cx,cy,r,a){a=a*Math.PI/180;return (cx+r*Math.sin(a)).toFixed(1)+' '+(cy-r*Math.cos(a)).toFixed(1)}
  function ticks(cx,cy,r,mini){
    var s='',b='',i;for(i=0;i<60;i++){if(mini&&i%5)continue;if(i%5)s+='M'+pol(cx,cy,r-2.600,i*6)+'L'+pol(cx,cy,r,i*6);else b+='M'+pol(cx,cy,r-(mini?6:4.600),i*6)+'L'+pol(cx,cy,r,i*6)}
    return '<path class="cc-t1" d="'+s+'"/><path class="cc-t2" d="'+b+'"/>';
  }
  function dial(cx,cy,r,n,flag,mini){
    var k=r/42;
    return '<circle cx="'+cx+'" cy="'+(cy+1.500)+'" r="'+(r+6.500*k)+'" class="cc-hole"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+5*k)+'" fill="url(#'+n+'b)"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+1.800*k)+'" class="cc-rim"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r+.6)+'" fill="url(#'+n+'f)"/>'+ticks(cx,cy,r-1.500*k,mini)+
      (mini?'':[[12,0],[3,90],[6,180],[9,270]].map(function(x){var p=pol(cx,cy,r-11.500,x[1]).split(' ');return '<text class="cc-n" x="'+p[0]+'" y="'+(+p[1]+3.300)+'">'+x[0]+'</text>'}).join(''))+
      (flag?'<g class="cc-flag" style="transform-origin:'+(cx-7*k)+'px '+(cy-(r-3)*k/k)+'px"><path d="M'+(cx-7*k)+' '+(cy-r+3)+'l'+(-3.200*k)+' '+15*k+'l'+6.800*k+' 0z"/><circle cx="'+(cx-7*k)+'" cy="'+(cy-r+3)+'" r="'+1.500*k+'"/></g>':'')+
      '<g class="cc-h" style="transform-origin:'+cx+'px '+cy+'px"><path d="M'+cx+' '+(cy+5*k)+'V'+(cy-20*k)+'"/></g><g class="cc-m" style="transform-origin:'+cx+'px '+cy+'px"><path d="M'+cx+' '+(cy+7*k)+'V'+(cy-33*k)+'"/></g><circle cx="'+cx+'" cy="'+cy+'" r="'+2.700*k+'" class="cc-pin"/>'+
      '<path class="cc-gl" d="M'+pol(cx,cy,r-5*k,-62)+'A'+(r-5*k)+' '+(r-5*k)+' 0 0 1 '+pol(cx,cy,r-5*k,-18)+'"/>';
  }
  /* own material: the same two dials, buttons and moves, other body, face and hands */
  function dial2(L,cx,cy,r,flag,mini){
    var K=L.clock,k=r/42,h=K.hands(mini),t=' translate('+cx+' '+cy+') scale('+k+')"',o='style="transform-origin:'+cx+'px '+cy+'px"',px=cx-7*k,py=cy-r+3;
    return K.face(cx,cy,r,k,mini)+(flag?'<g class="cc-flag" style="transform-origin:'+px+'px '+py+'px"><path style="fill:'+K.flag[0]+'" d="M'+px+' '+py+'l'+(-2.100*k)+' '+9.500*k+'l'+4.600*k+' 0z"/><circle style="fill:'+K.flag[1]+'" cx="'+px+'" cy="'+py+'" r="'+1.500*k+'"/></g>':'')+
      '<g class="cc-h2" '+o+'><g transform="'+t.slice(1)+'>'+h[0]+'</g></g><g class="cc-m2" '+o+'><g transform="'+t.slice(1)+'>'+h[1]+'</g></g>'+K.pin(cx,cy,k*(mini?1.500:1));
  }
  function full2(L){return '<svg class="cc" viewBox="0 0 240 158" aria-hidden="true" focusable="false">'+L.clock.body+dial2(L,69,83,42,true)+dial2(L,171,83,42,false)+'</svg>'}
  function mini2(L){return '<svg class="cc mini" viewBox="0 0 104 112" aria-hidden="true" focusable="false">'+L.clock.mini+dial2(L,52,61,38,true,true)+'</svg>'}
  function defs(n){
    return '<defs><linearGradient id="'+n+'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="cc-w1"/><stop offset=".5" class="cc-w2"/><stop offset="1" class="cc-w3"/></linearGradient><linearGradient id="'+n+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="cc-b1"/><stop offset=".5" class="cc-b2"/><stop offset="1" class="cc-b3"/></linearGradient><radialGradient id="'+n+'f" cx=".45" cy=".38" r=".75"><stop offset="0" class="cc-f1"/><stop offset="1" class="cc-f2"/></radialGradient></defs>';
  }
  function full(n){
    return '<svg class="cc" viewBox="0 0 240 158" aria-hidden="true" focusable="false">'+defs(n)+
      '<ellipse cx="120" cy="153" rx="106" ry="3.500" class="cc-sh"/>'+
      '<g class="cc-btn l"><rect x="61" y="6" width="22" height="7" rx="3" fill="url(#'+n+'b)"/><rect x="68.500" y="12" width="7" height="14" class="cc-stem"/></g><g class="cc-btn r"><rect x="157" y="6" width="22" height="7" rx="3" fill="url(#'+n+'b)"/><rect x="164.500" y="12" width="7" height="14" class="cc-stem"/></g>'+
      '<path d="M22 146L16 44Q16 22 40 22H200Q224 22 224 44L218 146Z" fill="url(#'+n+'w)"/>'+
      '<g class="cc-gr"><path d="M24 34C70 27 96 37 128 31S196 28 215 33M19 60C22 58 23 62 25 60M112 52C120 49 124 55 130 51M108 112C117 108 124 115 132 110M23 131C62 125 96 137 134 130S190 127 216 133M24 139C80 134 120 143 216 138"/></g>'+
      '<path class="cc-edge" d="M19 46Q19 25 40 25H200Q221 25 221 46"/>'+
      '<rect x="12" y="143" width="216" height="9" rx="3" fill="url(#'+n+'w)"/><path class="cc-edge" d="M15 145H225"/>'+
      '<circle cx="120" cy="84" r="8" class="cc-hole"/><circle cx="120" cy="84" r="6.500" class="cc-win"/><g class="cc-bal"><path d="M120 78.500V89.500M114.500 84H125.500"/></g>'+
      dial(69,83,42,n,true)+dial(171,83,42,n,false)+'</svg>';
  }
  function mini(n){
    return '<svg class="cc mini" viewBox="0 0 104 112" aria-hidden="true" focusable="false">'+defs(n)+'<rect x="41" y="1" width="22" height="8" rx="3" fill="url(#'+n+'b)"/><rect x="48" y="7" width="8" height="8" class="cc-stem"/><rect x="4" y="12" width="96" height="98" rx="20" fill="url(#'+n+'w)"/>'+dial(52,61,38,n,true,true)+'</svg>';
  }
  if(TS.mat)TS.mat.paint();
  TS.clock=function(el,opt){
    opt=opt||{};var n='cc'+(++uid);el.innerHTML=TS.look?(opt.mini?mini2:full2)(TS.look):opt.mini?mini(n):full(n);
    var svg=el.firstChild,H=svg.querySelectorAll('.cc-h,.cc-h2'),M=svg.querySelectorAll('.cc-m,.cc-m2'),F=svg.querySelector('.cc-flag'),R=svg.querySelector('.cc-btn.r'),L=svg.querySelector('.cc-btn.l'),last=[null,null];
    /* t: minutes past 12 */
    function hands(i,t){if(!M[i])return;t=Math.round(t*12)/12;if(last[i]===t)return;last[i]=t;M[i].style.transform='rotate('+t*6+'deg)';H[i].style.transform='rotate('+t/2+'deg)'}
    return {svg:svg,hands:hands,
      set:function(left,used){
        hands(0,-Math.max(0,left)/60000);if(used!=null)hands(1,used/60000);
        var m=left/60000,lift=m>0&&m<3?(3-m)/3*84:0;F.style.transform='rotate('+-lift.toFixed(1)+'deg)';svg.classList.toggle('over',left<=0);svg.classList.toggle('run',left>0);
      },
      press:function(){if(!R||TS.still())return;R.classList.add('dn');L.classList.add('up');setTimeout(function(){R.classList.remove('dn');L.classList.remove('up')},420)}};
  };
})();

/* 6: late sun over the Silk Road, a clay city and a caravan */
TS.scene=(function(){
var L;function p(d,f,o){return '<path d="'+d+'" fill="var(--s6-'+f+')"'+(o?' opacity="'+o+'"':'')+'/>'}
function s(d,f,w){return '<path d="'+d+'" fill="none" stroke="var(--s6-'+f+')" stroke-width="'+w+'" stroke-linecap="round"/>'}
function c(x,y,r,f,a){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--s6-'+f+')"'+(a?' opacity="'+a+'"':'')+'/>'}
function b(x,y,w,h,f){return p('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z',f)}
function n(a,f){var o='';for(var i=0;i<a;i++)o+=f(i);return o}
function g(x,y,k,h,a){return '<g transform="translate('+x+' '+y+') scale('+k+') rotate('+(a||0)+')">'+h+'</g>'}
function F(h){return L(0,0,1600,360,h)}
function A(x,y,w,h){var m=x+w/2,r=x+w,q=y+w*.55,t=y+w*.2;return 'M'+x+' '+(y+h)+'V'+q+'Q'+x+' '+t+' '+m+' '+y+'Q'+r+' '+t+' '+r+' '+q+'V'+(y+h)+'Z'}
function a(x,y,w,h,f){return p(A(x,y,w,h),f)}
function RA(k,x,d,y,w,h,f){return n(k,function(i){return a(x+i*d,y,w,h,f)})}
function R(k,x,d,r,f){return n(k,function(i){return p('M'+(x+i*d)+' '+r,f)})}
/* rib of a dome, k = 1 left edge .. -1 right edge */
function E(x,y,r,h,k,m){return (m?'M':'L')+(x-r*.93*k)+' '+y+'C'+(x-r*1.17*k)+' '+(y-h*.36)+' '+(x-r*.86*k)+' '+(y-h*.7)+' '+x+' '+(y-h)}
function lens(x,y,r,h,i,j,f){return p(E(x,y,r,h,i,1)+'C'+(x-r*.86*j)+' '+(y-h*.7)+' '+(x-r*1.17*j)+' '+(y-h*.36)+' '+(x-r*.93*j)+' '+y+'Z',f)}
function dome(x,y,r,h){return lens(x,y,r,h,1,-1,'t')+lens(x,y,r,h,.93,.74,'u')+lens(x,y,r,h,.55,.3,'u')+lens(x,y,r,h,-.36,-.6,'v')+lens(x,y,r,h,-.72,-1,'v')+
s(E(x,y,r,h,.66,1)+E(x,y,r,h,.2,1)+E(x,y,r,h,-.2,1)+E(x,y,r,h,-.66,1),'v',1)+s('M'+x+' '+(y-h+1)+'v-11','v',1.8)+c(x,y-h-6,2.4,'p')}
function cr(x,y,w,f){var k=Math.round(w/11),d='M'+x+' '+y,q=w/k;for(var i=0;i<k;i++)d+='h'+q*.18+'v-4q0-4 '+q*.32+'-4q'+q*.32+' 0 '+q*.32+' 4v4h'+q*.18;return p(d+'v3h-'+w+'z',f)}
function tw(x,y,w,h){return cr(x,y,w,'d')+p('M'+x+' '+y+'h'+w+'l4 '+h+'h-'+(w+8)+'z','d')+p('M'+(x+w*.62)+' '+y+'H'+(x+w)+'l4 '+h+'H'+(x+w*.66)+'z','e')+s('M'+(x-1)+' '+(y+13)+'h'+(w+2)+'M'+(x-2)+' '+(y+31)+'h'+(w+4),'e',1)+b(x+w*.38,y+19,3,7,'w')}
function house(x,y,w,h){return b(x,y,w,h,'c')+b(x+w*.72,y,w*.28,h,'c2')+b(x-1.5,y,w+3,2.5,'c2')+b(x+w*.2,y+9,4,6,'w')+b(x+w*.48,y+9,4,6,'w')}
function leaf(x,y,w,h,a,f){return g(x,y,1,p('M0 0C'+w+' '+-h*.22+' '+w*.85+' '+-h*.7+' 0 '+-h+'C'+-w*.85+' '+-h*.7+' '+-w+' '+-h*.22+' 0 0Z',f),a)}
function poplar(h,f,z){return p('M14.2 '+h+'L15.3 '+h*.4+'h1.4L17.8 '+h+'z','m')+leaf(16,h*.62,8,h*.6,1,z)+n(7,function(i){return leaf(16,h*[.9,.88,.76,.72,.58,.52,.86][i],h*.052+1,h*.44,[14,-13,10,-10,6,-5,1][i],i%2||i>5?f:z)})}
function an(k,t){return {c:'s6-'+k,s:'animation-duration:'+t+'s;animation-delay:-'+t*.6+'s'}}
function T(x,y,k,t){return L(x,y,24,60,g(0,36,k,s('M10 24Q9 12 2 4m9 20q0-14-2-24m3 24q1-13 6-21m-7.5 21Q7 16 0 13m12.5 11Q16 16 22 12','l',1.3)),an('sw',t))}
function pop(q){return q.map(function(q){return L(q[0]-16,q[1]-q[2],32,q[2],poplar(q[2],'y','z'),q[3]&&an('sw',q[3]))}).join('')}
/* the two-humped camel */
var K=1.1,BODY='M13 54c-1-9 4-15 12-16 3-2 3-12 7-19 2.5-4.5 8-4 10 1 2.5 7 3 15 8 17 4.5-2 4-11 7.5-18.5 2-4.5 8-4.5 10 .5 3 8 3.5 17 8.5 23 5 6 12 7 15.5 1 3-5.5 3.5-13 6-17.5 2-4.5 5.5-6.5 9.5-5.5l10 3.5c3.5 1.5 4.5 5 2 7.5l-9 1.5c-3.5 1-4.5 4.5-5.5 9.5-2 11-7.5 21-16.5 24-4 1.5-7 1-10 2-7 5-18 4.5-27 3-9-1.5-16-2-23-3-9-1-14-6-15-14z',
HIND='M3 3c-2 9 0 17 4 23 1 4-1.5 6-1 9 1 7 2.5 12 2.5 17-1 2-1.5 4-1.5 6h11.5c0-2.5-2.5-4.5-5.5-5.5C12 46 11.5 41 12 36c1-5 7-12 9-22 1-6 0-11-2-14z',
FORE='M3 0C2 10 4 18 6.5 24c0 4 0 6 .3 9 .2 7 .4 12 .4 15-1.2 2-1.7 4-1.7 6H17c0-2.5-2-4.5-5.4-5.5-.3-6.5-.1-12.5 .8-17.5 .2-4 1.6-9 3.6-15 2-6 2-12 1-16z',
LOAD=[p('M38 33c7 6 16 6 23 0l5 27c-10 4-23 4-33 0z','r')+s('M36.5 41c8.5 4.5 17.5 4.5 26 0M34 55c10 4 21 4 31 0','p',1.8)+p('M49.5 45.5l5 5-5 5-5-5zm-10-.5l3.5 4.5L39 54l-3-4.5zm20 0l3.5 4.5L60 54l-4-4.5z','u'),
p('M36 40q14-6 28 0l2 22q-16 5-33 0z','p')+p('M53 37q7 1 11 3l2 22q-6 2.5-12 3z','j')+s('M42 37.5L40 64m16-26.5l2 27M34.5 51Q50 56 65 51','h2',1.3)+p('M43 38v-8q7-5 14 0v8z','r'),
n(3,function(i){return p('M'+(37+i)+' '+(55-i*9.5)+'h'+(27-i*2)+'a4.8 4.8 0 0 1 0 9.5h-'+(27-i*2)+'z',['r','t','p'][i])+c(37+i,59.7-i*9.5,4.75,['e','v','j'][i])+c(37+i,59.7-i*9.5,1.9,['p','u','r'][i])})+s('M46.5 34L46 65m12-31l1.5 31','n',1.3)];
function camel(x,i,d){
function q(X,Y,w,h,v,o){return L(X*K,Y*K,w*K,h*K,g(0,0,K,v),o)}
function leg(X,Y,h,v,f,a,t){return q(X,Y,24,h,p(v,f),{c:'s6-g',s:'transform:rotate('+a+'deg);animation-delay:'+(t-d)+'s'})}
return L(x,0,124*K,104*K,p('M8 114q55-7 110 0-55 7-110 0z','k',.45),{k:
leg(19,46,58,HIND,'n',-8,-1.6)+leg(61,50,54,FORE,'n',9,-1.2)+
q(0,0,124,104,s('M14 47Q8 52 9 64','n',2.2)+p('M7.5 62q4.5-2 4 3 0 5-3.5 8-2-6-.5-11z','n')+p(BODY,'m')+
p('M25 38c3-2 3-12 7-19 2.5-4.5 8-4 10 1-5 1-7 8-8 15-3 5-10 7-14 11-2-2 0-7 5-8zm29-6c1-5 2-10 3.5-13.5 2-4.5 8-4.5 10 .5-5.5 1-7 7-7.5 14z','o')+
p('M104.5 42c-2 11-7.5 21-16.5 24l-2 8-2.5-6.5L80 73l-2-7c10-4 18-12 22-26l2-6 4 1z','n')+p('M97.5 26q-1.5-6 2.5-8.5 3 2.5 2.5 5.5zM31 21.5c1-9.5 10.5-9.5 11.5 0q-2.5-2-4 1-2-3.5-3.5 0-1.5-3-4-1zm25.3 0C58 11 67.5 11 68.5 22q-3-3-4.5 1-2-4-3.5-.5-2-3-4.2-1z','n')+c(107.5,24.5,1.1,'p')+LOAD[i],{c:'s6-bo',s:'animation-delay:-'+d+'s'})+
leg(13,46,58,HIND,'m',9,-.4)+leg(65,50,54,FORE,'m',-8,0)})}
/* the man who leads them: long coat, felt hat, staff */
function man(x){
function boot(f,a,t){return L(x+7,62,16,50,p('M4 0h7l-.5 41q4.5 1.5 5.5 6v2H4z',f),{c:'s6-g',s:'transform:rotate('+a+'deg);animation-duration:1.9s;animation-delay:-'+t+'s'})}
return boot('n',12,.95)+boot('m',-11,0)+L(x,30,42,82,s('M37 24L33 82','n',1.8)+p('M9 25c1-6 12-7 14-1l2 21 3 21q-11 5-24 1l3-23z','t')+p('M9 25c-3 9-2 25-5 42q4 2 8 2l1-29z','v')+p('M7.5 43Q16 47 25 43l.5 4Q16 51 7 47z','p')+s('M17 28q5 10 18 8','v',5)+c(16.5,14.5,5.6,'o')+p('M8.5 13Q14 1 18.5 0q3.5 6 6 12.5-8.5-3-16 .5z','x')+p('M8 12.5Q16 9 25 12l0 2.5Q16 12 8 15z','r'))}
function moon(x,y,k){return L(x,y,70,70,g(0,0,k,p('M38 5A26 26 0 1 0 55 39A21 21 0 1 1 38 5Z','s')),{c:'s6-ni'})}
function cloud(x,y,k,t){return L(x,y,360,34,g(0,0,k,p('M0 20q50-5 80-4 40-12 85-3 50-7 75 2 50 0 90 6Q170 27 0 20z','x',.8)),an('dr',t))}
function band(l){L=l;
var far=p('M0 236q70-22 150-14t150-22q70-14 130 6t160 8q110 12 210-10t180-8q90-20 170 4t180 4q110-22 170-8t100-6v170H0z','a')+p('M300 200q70-14 130 6t160 8q-70 0-120 8t-140 14q10-22-30-36zm680-4q90-20 170 4t180 4q-80 4-130 16t-160 16q10-30-60-40z','a2')+
p('M0 262q180-36 380-16t380 4 420-10 420-4v124H0z','b');
/* Babaji Khatun near Taraz */
var tent=p('M396 226h70v70h-70z','f')+p('M448 226h18v70h-18z','g')+p('M404 214h54l3 13h-60z','e')+p('M431 158l-30 57h60z','f')+n(3,function(i){return p('M431 158L'+(441+i*7)+' 215h4z','g')})+p('M431 158l-27 57h5zm0 0l-15 57h5z','f2')+c(431,157,2.2,'t')+b(394,225,74,4,'f2')+b(398,232,66,4,'g')+
a(419,243,24,53,'g')+a(423,250,16,46,'h')+a(402,250,11,20,'g')+a(450,250,11,20,'e');
var town=house(560,214,40,60)+house(664,208,44,60)+p('M676 208a14 12 0 0 1 28 0z','c2')+house(1010,214,40,60)+house(1062,226,44,60)+p('M1020 214a12 11 0 0 1 24 0z','c')+house(1124,220,36,60)+g(155.4,44,.86,
p('M1096 292l4-142h20l4 142z','f')+p('M1112 150h8l4 142h-10z','g')+n(4,function(i){return b(1099-i*.8,166+i*26,22+i*1.6,5,i%2?'g':'t')})+p('M1097 150v-4h26v4zm4-4v-17h18v17z','f2')+a(1103,131,6,15,'h2')+a(1111,131,6,15,'h2')+lens(1110,129,12,20,1,-1,'t')+lens(1110,129,12,20,-.4,-1,'v'));
var wall=b(505,247,250,60,'d')+cr(505,247,250,'d')+b(963,250,237,60,'d')+cr(963,250,237,'d')+s('M505 262h250m-250 18h250m230-15h215m-215 18h215','e',1)+
tw(500,236,30,64)+tw(1050,240,30,60)+tw(1176,242,30,60)+
b(596,236,62,70,'d')+cr(596,236,62,'d')+b(646,236,12,70,'e')+a(609,248,36,56,'e')+a(614,254,26,50,'h')+b(596,241,62,3,'t');
/* the shrine of Turkistan, simplified */
var shrine=b(728,214,140,90,'f')+b(728,214,140,5,'f2')+b(728,221,140,6,'v')+R(12,733,11.5,'224l3-2.5 3 2.5-3 2.5z','u')+n(4,function(i){return a(735+i*28,236,21,60,'g')+(i%2?p('M'+(745.5+i*28)+' 252l6 8-6 8-6-8z','t'):a(740+i*28,250,11,46,'h'))})+
b(764,176,62,38,'f')+b(805,176,21,38,'g')+b(762,174,66,5,'t')+b(764,190,62,11,'v')+R(6,767,10,'195.5l3.5-4 3.5 4-3.5 4z','u')+RA(4,770,14,203,6,11,'h')+dome(795,175,38,60)+
b(866,142,116,160,'f')+b(866,142,116,5,'f2')+b(874,152,100,8,'t')+R(9,879,11.3,'156l3-3 3 3-3 3z','p')+a(886,166,76,140,'g')+a(894,177,60,128,'j2')+p('M924 177q30 12 30 33v95h-30z','e')+a(907,222,34,84,'e')+a(913,234,22,70,'h')+
p('M874 166h7v130h-7zm93 0h7v130h-7z','g')+n(8,function(i){return p('M877.5 '+(170+i*15)+'l2.5 5-2.5 5-2.5-5zM970.5 '+(170+i*15)+'l2.5 5-2.5 5-2.5-5z','t')})+
[856,974].map(function(x){return p('M'+(x+2)+' 134h16l3 168h-22z','f')+p('M'+(x+11)+' 134h7l3 168h-9z','g')+p('M'+x+' 134v-5h20v5z','f2')+n(4,function(i){return b(x+1.5-i*.5,152+i*32,17+i,4,'t')})}).join('');
var dune=p('M0 292q170-30 330-8t370 8 350-2 280-14 270 16v68H0z','i')+p('M182 271q68-1 148 13 90 12 190 12-140 4-250 30-100 20-260 26c70-22 196-46 172-81zm1140 6q128-7 278 15v68h-60c-120-20-244-48-218-83z','j')+p('M560 304q160 8 300 0t270 0q-150 10-310 7t-260-7z','j');
var front=p('M0 338q220-20 470 6t430 6 390-8 310-12v30H0z','k')+p('M0 352q160-18 380 4H0zm1180 8q200-24 420-12v12z','l');
return L(0,20,1600,150,s('M50 60h0m150 50h0m160-70h0m20 90h0m80-20h0m80-80h0m30 60h0m140 0h0m90-40h0m140 40h0m90 10h0m40-60h0m190 60h0m130-40h0m170 40h0','s',3.2),{c:'s6-ni'})+
L(520,112,180,180,c(90,90,88,'s2',.45),{c:'s6-br s6-da'})+L(548,140,124,124,c(62,62,62,'s'),{c:'s6-da'})+
moon(560,142,1.15)+
cloud(250,96,1,90)+cloud(980,50,1.1,118)+
F(far)+
L(1000,128,120,50,[[10,30,1],[38,14,.8],[60,32,.9],[92,20,.7]].map(function(q){return g(q[0],q[1],q[2],s('M0 0q6-7 12 0 6-7 12 0','h',2.2))}).join(''),{c:'s6-fl s6-da'})+
F(town)+pop([[701,292,96],[1045,294,84]])+F(wall+g(103,39.5,.88,shrine)+tent)+
pop([[497,300,88],[341,292,120,8.4],[363,294,96,7.1],[317,292,92],[1237,290,104,7.8],[1261,290,80]])+
F(dune)+
L(400,330-104*K,470,104*K,s('M133 30q17 20 47 16m89-16q19 20 47 18m88-18q14 22 33 20','p',1.2),{c:'s6-go',k:camel(0,2,.7)+camel(136,1,1.5)+camel(272,0,0)+man(424)})+
F(front)}
/* left margin: a banded brick minaret, poplars, clay jars, swifts */
function swift(x,y,k,a){return g(x,y,k,p('M0-7q1.5 4 2 6 7-2 13 6Q8 1.5 2 3l-.5 4L3 12 0 9l-3 3 1.5-5L-2 3q-6-1.5-13 2 6-8 13-6 .5-2 2-6z','q2'),a)}
function brick(x,y,w,r,q){var k=Math.round(w/8),e=w/k/2;r/=2;return R(k,x+e,e*2,y+'l'+e+' '+r+'-'+e+' '+r+'-'+e+'-'+r+'z',q)}
function jar(x,y,k){return g(x,y,k,p('M-8 0h16c-1 6 11 9 11 19 0 13-10 19-11 27H-8c-1-8-11-14-11-27 0-10 12-13 11-19z','d')+p('M8 0c-1 6 11 9 11 19 0 13-10 19-11 27H0c7-12 11-32 3-46z','e')+b(-10,-3,20,4,'f')+s('M-17 14q17 4 34 0m-36 6q19 5 38 0','g',1.4))}
function left(l){L=l;
return L(0,600,360,300,p('M0 50q60-24 130-12t140-8 90 6v264H0z','a')+p('M0 92q110-30 220-8t140-4v220H0z','b'))+
L(150,620,210,90,house(14,44,40,50)+house(62,52,30,40)+b(100,46,34,40,'c')+lens(117,46,20,30,1,-1,'t')+lens(117,46,20,30,.9,.4,'u')+b(140,58,60,30,'c')+cr(140,58,60,'c'))+
pop([[24,800,270,8.6],[176,812,230,7.3],[212,806,180,6.4],[238,810,140,7.9]])+
L(0,430,200,420,'<g transform="translate(0 -430)">'+p('M58 850l12-338h50l12 338z','f')+b(62,505,66,8,'f2')+n(6,function(i){return b(65+i*10.5,513,5,7,'g')})+
b(74,458,42,47,'f')+b(102,458,14,47,'g')+RA(3,77.5,13,466,9,37,'h2')+b(70,452,50,7,'f2')+p('M73 452q3-22 22-36 19 14 22 36z','t')+p('M95 416q19 14 22 36h-16q3-22-6-36z','v')+s('M95 417v-12','v',2)+
n(6,function(i){var y=532+i*54,x=69.3-i*1.9,w=190-2*x;return b(x,y,w,3,'g')+brick(x+1,y+6,w-2,13,i%2?'g':'t')+b(x,y+22,w,3,'g')+n(i%2?0:3,function(j){return b(x+7+j*17,y+34+j%2*7,9,3,'g')})})+p('M101 512h19l12 338h-25z','n',.3)+'</g>')+
L(30,430,170,170,swift(85,14,.8,-90)+swift(150,110,.62,20),{c:'s6-or'})+L(110,470,150,150,swift(12,60,.7,190),an('or',23))+
L(0,770,360,130,p('M0 38q100-18 200-4t160-4v100H0z','i')+p('M0 62h244v68H0z','f')+b(0,58,250,8,'f2')+n(24,function(i){return b(i%8*30+(i/8|0)%2*14-2,74+(i/8|0)*20,18,2,'g')})+p('M244 66h8v64h-8z','g'))+
L(140,776,110,54,jar(25,8,1)+jar(62,20,.74)+jar(92,29,.55))+
T(268,800,1,7)}
/* right margin: a stone balbal and saxaul on a dune, the caravan far away */
function right(l){L=l;
var far=R(4,4,34,'15q0-5 5-6 1-5 3-5 2 0 3 5 2-6 4-6 2 0 3 6 3 2 5-1l2-6 5 1-1 2-3 0q-1 8-7 9h-15q-4 1-4 1z','m');
function legs(q,d){return L(q,14,140,13,s('M6 0v12m10.5-12v12m23.5-12v12m10.5-12v12m23.5-12v12m10.5-12v12m23.5-12v12m10.5-12v12','m',1.7),{c:'s6-sk',s:'transform:skewX('+(d?9:-9)+'deg);animation-delay:-'+d+'s'})}
var B=[[-34,0,-50],[34,4,52],[-20,-16,-26],[22,-14,28],[0,-24,0],[-10,6,-12],[14,8,12]],bush=B.map(function(q){return s('M0 44Q'+q[0]*.3+' 18 '+q[0]+' '+q[1],'m',2.4)}).join('')+n(35,function(i){var q=B[i%7],k=i/7|0;return leaf(q[0],q[1]+6,7.5,32-k*2,q[2]+[64,-62,36,-34,0][k],k%2?'y':'z')});
return L(170,540,110,110,c(55,55,54,'s2',.6),{c:'s6-br s6-da'})+L(186,556,78,78,c(39,39,38,'s'),{c:'s6-da'})+moon(196,540,1)+
L(0,600,360,300,p('M0 40q90-20 190-6t170-20v286H0z','a')+p('M210 32q90-6 150-18v46q-90-8-150-28z','a2'))+
L(150,628,140,27,far,{c:'s6-fa',k:legs(0,0)+legs(1.2,.95)})+
L(0,640,360,260,p('M0 20Q180 8 360 18V260H0Z','b')+p('M0 74Q120 30 250 54T360 40V260H0Z','c')+p('M196 47q94 13 164-7v80Q250 90 196 47z','c2'))+
L(206,708,40,60,p('M9 60q-3-30 2-38Q9 6 20 4q11 2 9 18 5 8 2 38z','q2'))+
L(0,720,360,180,p('M0 70q120-54 260-26t100-8v144H0z','i')+p('M150 34q100 30 210 2v144H60q180-70 90-146z','j'))+
L(96,722,150,130,s('M78 132q-12-14-2-26t-2-18m1 20q15-6 17-20m-21 30q-15-6-16-24','m',6))+L(96,712,150,130,g(74,84,1,bush),an('sw',8.5))+
L(258,672,84,190,p('M2 184q44-12 88 0-44 12-88 0z','k',.4)+p('M14 186q-6-66-2-96 2-18 16-24-6-10-5-30Q24 8 43 6q19 2 19 28 0 22-6 32 15 6 17 26 4 38-2 94z','q')+p('M43 6q19 2 19 28 0 22-6 32 15 6 17 26 4 38-2 94H54q8-66 0-94-8-18-4-36 6-36-7-50z','q2')+
s('M30 34q6-4 11 0v14m0-14q6-4 12 0M26 68q16 10 32 0M20 96q-1 20 13 24m33-24q0 20-14 24m-39 26h60','c2',2.6)+p('M41 52q-7-3-11 6 8 0 11-4 4 4 12 4-4-9-12-6zm-9 56h21q-1 12-7 14v5h4v3H35v-3h4v-5q-6-2-7-14z','c2')+p('M34 146l2 26h5l1-26z','c2'))+
L(0,820,360,80,p('M0 40q140-26 250-10t110-6v56H0z','d'))+
T(322,792,1.2,6)+T(232,806,1,7.3)}
return {band:band,left:left,right:right}})();
/* The moving picture of a site. A scene (looks/scene/<g>.js) fills TS.scene with band(L), left(L), right(L); this file only places it.
   Every moving piece is an element of its own that changes transform or opacity, nothing else, so a weak phone does not redraw it. */
(function(){
  if(!TS.scene)return;
  /* one piece: x y w h in units of the picture, inner = SVG content in its own 0 0 w h box, c = classes, s = style, k = pieces inside it */
  function L(x,y,w,h,inner,o){o=o||{};return '<div class="l'+(o.c?' '+o.c:'')+'" style="--x:'+x+';--y:'+y+';--w:'+w+';--h:'+h+(o.s?';'+o.s:'')+'">'+(inner?'<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true" focusable="false">'+inner+'</svg>':'')+(o.k||'')+'</div>'}
  var S=TS.scene,W=window,wide=W.matchMedia('(min-width:1240px)'),$app=document.getElementById('app'),box={},now='',seen;
  /* the size of one unit: the picture always covers its frame, standing on the ground line */
  function size(){fit();for(var k in box){var b=box[k],f=k.slice(0,1)==='b'?[1600,360]:[360,900],r=b.getBoundingClientRect();if(r.width)b.firstChild.style.setProperty('--u',Math.max(r.width/f[0],r.height/f[1]).toFixed(4)+'px')}}
  /* on a phone the picture takes the free room between the last answer and the bar with the buttons, and stands on that bar */
  function fit(){var b=box.b;if(!b)return;var d=document.querySelector('#app .dock'),on=b.classList.contains('end')&&d&&getComputedStyle(d).position==='fixed',st=b.style;
    if(!on){st.height=st.marginTop='';return}
    var o=$app.getBoundingClientRect(),free=document.documentElement.clientHeight-d.offsetHeight-(o.bottom+W.pageYOffset),h=Math.max(104,Math.min(210,free));st.height=h+'px';st.marginTop=Math.max(0,Math.floor(free-h))+'px'}
  function make(k,html){var d=document.createElement('div');d.className='sc sc-'+k;d.setAttribute('aria-hidden','true');d.innerHTML='<div class="st">'+html+'</div>';if(seen)seen.observe(d);return d}
  function drop(k){if(box[k]){if(seen)seen.unobserve(box[k]);box[k].remove();delete box[k]}}
  function place(){
    var h=location.hash.replace(/^#\/?/,''),gate=$app.classList.contains('gate'),top=gate||!h||h==='home',test=$app.classList.contains('test'),want=(top?'top':wide.matches?'sides':'end')+(test?' test':'');
    if(want===now)return;now=want;
    document.body.classList.toggle('sc-t',test);
    var band=top||!wide.matches;
    if(band){drop('l');drop('r');if(!box.b)box.b=make('b',S.band(L));box.b.classList.toggle('end',!top);var at=top?$app:document.querySelector('.rl');if(box.b.nextElementSibling!==at)at.parentNode.insertBefore(box.b,at)}
    else{drop('b');if(!box.l){box.l=make('l',S.left(L));box.r=make('r',S.right(L));var hd=document.getElementById('top');hd.parentNode.insertBefore(box.l,hd);hd.parentNode.insertBefore(box.r,hd)}}
    size();
  }
  if(W.IntersectionObserver)seen=new IntersectionObserver(function(a){a.forEach(function(e){e.target.classList.toggle('far',!e.isIntersecting)})});
  document.addEventListener('visibilitychange',function(){document.documentElement.classList.toggle('hold',document.hidden)});
  new MutationObserver(place).observe($app,{attributes:true,attributeFilter:['class']});
  if(W.ResizeObserver)new ResizeObserver(function(){if(box.b&&now.indexOf('test')>0)size()}).observe($app);
  W.addEventListener('hashchange',function(){setTimeout(place)});W.addEventListener('resize',size);
  if(wide.addEventListener)wide.addEventListener('change',place);
  TS.scenePlace=function(){S=TS.scene;for(var k in box)drop(k);now='';place()};place();
})();
