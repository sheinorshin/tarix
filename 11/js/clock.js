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
/* 11: dark glass and steel with an amber line, Kazakhstan today. Emblem: the Baiterek tower in Astana */
TS.look=(function(){var M=TS.mat,c=M.c,p=M.p,A='#ffb638';
function bar(l,w,k,m){return '<path d="M0 8V-'+l+'" stroke="'+k+'" stroke-width="'+(m?w*2:w)+'" stroke-linecap="round"/>'}
return {n:11,defs:M.g('k1','#2f424d','#18242c')+M.g('k2','#cdd6da','#7f8f97'),
mark:'<circle cx="16" cy="8.600" r="4.600" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.350" stroke-linecap="round" d="M12.300 29V21.500C12.300 16.800 8.900 13.500 7.800 6.500M19.700 29V21.500C19.700 16.800 23.100 13.500 24.200 6.500M14.700 29V20.500C14.700 17.600 12.300 15.600 10.900 12.600M17.300 29V20.500C17.300 17.600 19.700 15.600 21.100 12.600M9.300 13.700C12 16.700 20 16.700 22.700 13.700M12.300 21.800H19.700M12.300 25.300H19.700M8.500 30H23.500"/>',
art:'<rect x="22" y="4" width="96" height="93" rx="6" fill="#7f8f97"/><rect x="22" y="3" width="96" height="92" rx="6" fill="url(#k1)"/>'+p('M24 8.500A4 4 0 0 1 28 4.500H112A4 4 0 0 1 116 8.500',0,'#8fa4ae',1.200)+p('M34 16.500H88',0,A,2,' stroke-linecap="round"')+p('M34 24H70',0,'#e8eef0',1.600,' stroke-linecap="round"')+[34,48.500,63,77.500].map(function(y,i){return '<rect x="32" y="'+y+'" width="76" height="10.500" rx="2" '+(i===1?'fill="#2f8553"':'fill="#fff" fill-opacity=".14"')+'/>'}).join('')+p('M95.500 53.700l2.800 2.800 5-5.600',0,'#fff',2.200,' stroke-linecap="round" stroke-linejoin="round"'),
clock:{
body:'<ellipse cx="120" cy="153" rx="104" ry="2.800" fill="#13212a" opacity=".2"/><g class="cc-btn l">'+p('M50 24V14A3 3 0 0 1 53 11H85A3 3 0 0 1 88 14V24Z','url(#k2)')+'</g><g class="cc-btn r">'+p('M152 24V14A3 3 0 0 1 155 11H187A3 3 0 0 1 190 14V24Z','url(#k2)')+'</g>'+
p('M44 143H72V152H44ZM168 143H196V152H168Z','#7f8f97')+'<rect x="13" y="21" width="214" height="125" rx="9" fill="url(#k1)"/>'+p('M15 28A6.500 6.500 0 0 1 21.500 22H218.500A6.500 6.500 0 0 1 225 28',0,'#8fa4ae',1.300,' opacity=".8"')+c(120,123,2.200,A),
mini:'<rect x="4" y="9" width="96" height="101" rx="11" fill="url(#k1)"/>',
face:function(x,y,r,k,m){return (m?c(x,y,r+1,'#e6edef'):c(x,y,r+1.500*k,'none',' stroke="#7f8f97" stroke-width="1"'))+M.ticks(x,y,r-(m?3:2.200),m,{l:m?7:5,w:1.700,c:m?'#18242c':'#e8eef0'},{l:2.600,w:.7,c:'#6d808a'})+(m?'':M.num(x,y,r-14,'#e8eef0','font-family="Onest,sans-serif" font-weight="500" font-size="10.500"',[12,0,0,3,0,0,6,0,0,9]))},
hands:function(m){return [bar(19,2.800,m?'#18242c':'#ffffff',m),bar(32,1.800,m?'#c87a06':A,m)]},pin:function(x,y,k){return c(x,y,2.600*k,k<.95?'#18242c':'#ffffff')},flag:['#ff6a4d','#ffd0c4']}};
})();
TS.look.ui={"topics":"<path d=\"M12 5v16\" /><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />","mock":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /><circle cx=\"12\" cy=\"14\" r=\"8\" />","terms":"<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" /><path d=\"m8 13 4-7 4 7\" /><path d=\"M9.1 11h5.7\" />","me":"<circle cx=\"12\" cy=\"8\" r=\"5\" /><path d=\"M20 21a8 8 0 0 0-16 0\" />","out":"<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />","cloud":"<path d=\"m17 15-5.5 5.5L9 18\" /><path d=\"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327\" />","find":"<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />","list":"<path d=\"M13 5h8\" /><path d=\"M13 12h8\" /><path d=\"M13 19h8\" /><path d=\"m3 17 2 2 4-4\" /><path d=\"m3 7 2 2 4-4\" />","x":"<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />","left":"<path d=\"m15 18-6-6 6-6\" />","right":"<path d=\"m9 18 6-6-6-6\" />","repeat":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />","grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />","blank":"<circle cx=\"12\" cy=\"12\" r=\"10\" />","trash":"<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","check":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />","paper":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />","home":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />","shuffle":"<path d=\"m18 14 4 4-4 4\" /><path d=\"m18 2 4 4-4 4\" /><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />","bulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /><path d=\"M9 18h6\" /><path d=\"M10 22h4\" />","compare":"<path d=\"M8 3 4 7l4 4\" /><path d=\"M4 7h16\" /><path d=\"m16 21 4-4-4-4\" /><path d=\"M20 17H4\" />","go":"<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />","plus":"<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />","chart":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" />","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />","people":"<path d=\"M18 21a8 8 0 0 0-16 0\" /><circle cx=\"10\" cy=\"8\" r=\"5\" /><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />","factory":"<path d=\"M12 16h.01\" /><path d=\"M16 16h.01\" /><path d=\"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z\" /><path d=\"M8 16h.01\" />","wheat":"<path d=\"M2 22 16 8\" /><path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\" /><path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\" /><path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\" /><path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4\" /><path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0\" /><path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0\" /><path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0\" />","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />","mega":"<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\" /><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\" /><path d=\"M8 6v8\" />","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />"};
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

/* 11: Astana at early evening over the Yesil, west to east as in the real city */
TS.scene=(function(){
function v(k){return 'var(--s11-'+k+')'}
function P(d,f,e){return '<path d="'+d+'" fill="'+(f?v(f):'none')+'"'+(e||'')+'/>'}
function R(x,y,w,h,f,e){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+v(f)+'"'+(e||'')+'/>'}
function C(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+v(f)+'"'+(e||'')+'/>'}
/* a strip y..y+h in the coordinates of the whole picture: small layers are light on a weak phone */
function Z(L,w,y,h,k,o){return L(0,y,w,h,'<g transform="translate(0 -'+y+')">'+k+'</g>',o)}
function S(d,k,w,e){return P(d,0,' stroke="'+v(k)+'" stroke-width="'+w+'"'+(e||''))}
function G(t,k){return '<g transform="'+t+'">'+k+'</g>'}
/* cells of a window grid; q(column,row) picks which */
function W(x,y,n,m,dx,dy,w,h,q){var d='',i,j;for(j=0;j<m;j++)for(i=0;i<n;i++)if(!q||q(i,j))d+='M'+(x+i*dx)+' '+(y+j*dy)+'h'+w+'v'+h+'h-'+w+'z';return d}
/* a fixed scatter of windows, group k of 6 */
function pick(k,s){return function(i,j){var t=Math.sin((i>>1)*12.9+j*78.2+s)*437.5;return Math.floor((t-Math.floor(t))*6)===k}}
/* rotor of a wind turbine */
function rotor(L,x,y,r,t,d,f){var b='M-1.2 1C'+[-r*.055,-r*.16,-r*.03,-r*.5,-.5,-r].join(' ')+'H.4C'+[r*.012,-r*.5,r*.02,-r*.2,1.2,1].join(' ')+'Z',s='',i;for(i=0;i<3;i++)s+=G('rotate('+(i*120+d*17)+')',P(b,f));
return L(x-r,y-r,2*r,2*r,G('translate('+r+' '+r+')',s+C(0,0,Math.max(1.6,r*.045),f)),{c:'s11-ro',s:'animation-duration:'+t+'s;animation-delay:-'+d+'s'})}
function mast(x,y,b,r,f){var w=r*.035;return P('M'+(x-w)+' '+y+'h'+(2*w)+'L'+(x+w*2)+' '+b+'h-'+(4*w)+'Z',f)+R(x-w*1.6,y-w*1.3,w*5,w*2.6,f,' rx="'+w+'"')}
function cloud(w,h,f){var r=h/4;return '<g fill="'+v(f)+'" opacity="'+v('co')+'"><rect y="'+r*2+'" width="'+w+'" height="'+r*2+'" rx="'+r+'"/><rect x="'+w*.24+'" y="'+r*.5+'" width="'+w*.44+'" height="'+r*2.8+'" rx="'+r*1.4+'"/><rect x="'+w*.72+'" y="'+r*.2+'" width="'+w*.18+'" height="'+r*.9+'" rx="'+r*.45+'"/></g>'}

/* Baiterek: tubes run up a slim trunk and open into a crown, the sphere sits in it; foot at 0 0 */
function baiterek(){
function tube(s){return 'M'+13*s+' 0C'+9*s+' -16 '+7.4*s+' -36 '+7.4*s+' -66C'+7.4*s+' -94 '+25*s+' -98 '+35*s+' -141'}
/* near the top every tube forks */
function fork(s,t){return 'M'+27.5*s+' -116L'+36*t+' -'+(141+4*(1-t*t))}
var b='',f='',i,q=[-1,-.66,-.24,.24,.66,1];
for(i=0;i<5;i++)b+=tube([-.8,-.42,0,.42,.8][i]);for(i=0;i<6;i++)f+=tube(q[i]);var k='';for(i=0;i<5;i++)k+=fork(q[i],(q[i]+q[i+1])/2)+fork(q[i+1],(q[i]+q[i+1])/2);
return P('M-9 0C-6 -18 -5 -34 -5 -66C-5 -88 -9 -98 -13 -108H13C9 -98 5 -88 5 -66C5 -34 6 -18 9 0Z','b3')+S(b,'b2',1.1)+
C(0,-132,21,'g2')+P('M-21 -132A21 21 0 0 1 6 -152.1A27 27 0 0 0 -8 -112.6A21 21 0 0 1 -21 -132Z','g1')+
S(k,'b1',.9)+S(f,'b1',1.6,' stroke-linecap="round"')+S('M-8 -46Q0 -43 8 -46M-7.5 -66Q0 -63 7.5 -66M-9 -84Q0 -80 9 -84M-16.5 -101Q0 -94 16.5 -101M-27.5 -116Q0 -106 27.5 -116','b1',1.2)+
P('M-24 0L-17 -7H17L24 0Z','b3')}
/* the tent: a net of cables hung on one leaning mast */
function shatyr(){var r='',i,x=[-88,-66,-40,-12,18,46,70];
for(i=0;i<7;i++)r+='M8 -122Q'+(8+(x[i]-8)*.22)+' -46 '+x[i]+' -3';
return P('M-104 0C-64 -20 -14 -58 6 -122L15 -150L12 -122C20 -72 50 -30 84 0Z','t1')+P('M9 -122L15 -150L12 -122C20 -72 50 -30 84 0H30C22 -40 13 -80 9 -122Z','t2')+
S(r,'t3',1)+S('M-1 -96Q8 -92 16 -96M-15 -70Q6 -61 27 -70M-38 -44Q4 -29 43 -44M-70 -20Q0 -2 64 -20','t3',.9)+P('M-108 0Q-10 -13 88 0Z','m3')}
/* gold glass cones cut flat */
function gold(){var d='',i,w;for(i=0;i<9;i++){w=18.9+i*.63;d+='M-'+w+' -'+(90-i*9.5)+'Q0 -'+(93.5-i*9.5)+' '+w+' -'+(90-i*9.5)}
return P('M-25 0L-18.5 -98Q0 -102 18.5 -98L25 0Z','o2')+P('M-25 0L-18.5 -98Q-13 -99.6 -7 -100L-9 0Z','o1')+P('M10 0L8 -99.8Q14 -99.3 18.5 -98L25 0Z','o3')+S(d,'o4',1.3)+P('M-18.5 -98Q0 -102 18.5 -98Q0 -94.5 -18.5 -98Z','o3')}
/* Aqorda: white house with a blue dome and a gold spire */
function aqorda(){return R(-32,-30,64,30,'t1')+R(-32,-30,64,3,'t2')+R(12,-27,20,27,'t2')+P(W(-28,-24,8,1,7.4,1,3.4,20),'m2')+R(-13,-37,26,8,'t1')+R(-10,-43,20,7,'t2')+P('M-12 -43C-12 -55 -5 -59 0 -61C5 -59 12 -55 12 -43Z','d1')+P('M4 -58.5C8 -55 12 -52 12 -43H5Z','d2')+R(-.8,-76,1.6,16,'g1')}
/* the Palace of Peace: stone triangles below, a glass tip above */
function pyramid(){return P('M0 -80L-52 0H52Z','t2')+P('M0 -80L-52 0H16Z','t1')+S('M-39 -20H39M-26 -40H26M-26 0L-39 -20M0 0L-26 -40L-13 -20M-26 0L0 -40L26 0M0 0L26 -40M26 0L39 -20M-13 -60L0 -40L13 -60','t3',1.1)+P('M0 -80L-13 -60H13Z','g2')+P('M0 -80L-13 -60H4Z','g1')}
/* glass tower: x, top, width, foot, kind (0 flat 1 slanted 2 stepped 3 round), window columns */
function tower(t,lit){var x=t[0],y=t[1],w=t[2],b=t[3],k=t[4],n=t[5],dx=(w-5)/n,m=Math.floor((b-y-(k?16:8))/9),s=x+w*.64,o=y+(k?15:6);
if(lit!==undefined)return P(W(x+3.5,o,n,m,dx,9,dx-2,5,pick(lit,x)),'w');
var d=k===1?'M'+x+' '+(y+13)+'L'+(x+w)+' '+y+'V'+b+'H'+x+'Z':k===2?'M'+x+' '+(y+11)+'H'+(x+w*.3)+'V'+y+'H'+(x+w)+'V'+b+'H'+x+'Z':k===3?'M'+x+' '+(y+12)+'Q'+x+' '+y+' '+(x+w*.64)+' '+y+'H'+(x+w)+'V'+b+'H'+x+'Z':'M'+x+' '+y+'H'+(x+w)+'V'+b+'H'+x+'Z';
return P(d,'m1')+P(k===1?'M'+s+' '+(y+4.7)+'L'+(x+w)+' '+y+'V'+b+'H'+s+'Z':'M'+s+' '+y+'H'+(x+w)+'V'+b+'H'+s+'Z','m2')+P(W(x+3.5,o,n,m,dx,9,dx-2,5),'m3')+P(W(x+3.5,o,n,m,dx,9,dx-2,5,pick((x+1)%6,x)),'wn')+(k===2?R(x+w*.6,y-20,1.6,20,'m2'):'')}
var B=296,TW=[[30,212,40,B,0,5],[78,186,34,B,1,4],[120,226,46,B,2,6],[634,198,34,B,1,4],[675,220,44,B,0,5],[1068,190,36,B,3,4],[1110,222,32,B,2,4],[1516,206,38,B,1,5],[1560,228,44,B,0,5]];
function city(){var s='',i;for(i=0;i<TW.length;i++)s+=tower(TW[i]);return s+G('translate(540 '+B+')',shatyr())+G('translate(972 '+B+')',aqorda())+G('translate(908 '+B+')',gold())+G('translate(1036 '+B+')',gold())+G('translate(1202 '+B+')',pyramid())}
/* a line of tree crowns, z = size */
function trees(a,b,y,f,z){var d='',x=a,i=0,r,t;while(x<b){r=Math.round(z*(.8+(i*7%5)*.14));t=Math.round(z*(.7+(i*3%7)*.17)*(x+3*r>b?.45:1));d+='M'+x+' '+y+'v-'+t+'a'+r+' '+Math.round(r*1.15)+' 0 0 1 '+2*r+' 0v'+t+'z';x+=Math.round(r*1.2);i++}return P(d,f)}
/* lamp light on water under a lit tower */
function streak(x,w){return P(W(x+3,B+6,3,1,w/3,1,3,34)+W(x+1,B+16,2,3,w/2,9,w/3,1.6),'w',' opacity=".34"')}
function reeds(n,f){var d='',e='',i,x,t,y;for(i=0;i<n;i++){x=8+i*(50/n);t=x+(i*5%7-2)*3.5;y=8+(i*7)%5*6;d+='M'+(x-1.2)+' 60Q'+x+' '+(y+26)+' '+t+' '+y+'Q'+(x+2.5)+' '+(y+28)+' '+(x+1.2)+' 60Z';if(i%4===1)e+='M'+t+' '+(y-4)+'l-1 9'}return P(d,f)+S(e,f,3,' stroke-linecap="round"')}

return {
band:function(L){var h='',i,p='',a;
h+=L(0,0,1600,360,C(388,196,58,'h2')+C(388,196,36,'h1')+P(W(40,20,1,1,1,1,2,2)+[[210,60],[470,34],[560,92],[700,50],[768,112],[905,30],[1010,84],[1130,44],[1240,96],[1330,28],[1470,70],[640,18],[350,40]].map(function(q){return 'M'+q[0]+' '+q[1]+'h1.8v1.8h-1.8z'}).join(''),'st'));
h+=L(582,122,176,20,cloud(176,20,'c1'),{c:'s11-go',s:'--f:-840;--t:1140;animation-duration:118s;animation-delay:-52s'});
h+=L(1040,140,200,20,cloud(200,20,'c1'),{c:'s11-go',s:'--f:-1280;--t:600;animation-duration:96s;animation-delay:-62s'});
h+=Z(L,1600,150,152,P('M0 262Q90 226 250 236T470 262Q640 250 800 262T1130 262Q1300 226 1420 240T1600 236V300H0Z','f1')+
mast(262,176,240,34,'f3')+mast(338,158,250,38,'f3')+mast(424,186,256,32,'f3')+mast(1316,176,244,34,'f3')+mast(1420,164,244,38,'f3'));
[[262,176,34,21,3],[338,158,38,26,11],[424,186,32,18,7],[1316,176,34,23,5],[1420,164,38,28,14]].forEach(function(q){h+=rotor(L,q[0],q[1],q[2],q[3],q[4],'f3')});
/* far quarters in the mist */
p='M170 300V252H196V240H214V262H440V256H466V238H488V262H600V244H622V228H640V262H706V236H724V216H742V248H760V258H846V240H862V224H884V252H1060V214H1078V236H1140V226H1160V252H1240V262H1500V246H1530V300Z';
h+=Z(L,1600,205,97,P(p,'f2')+P(W(728,222,2,5,6,7,2.5,3)+W(866,230,2,4,8,7,2.5,3)+W(1144,232,2,5,7,7,2.5,3)+W(626,234,2,4,7,7,2.5,3),'w',' opacity=".55"'));
h+=Z(L,1600,140,158,city());
[0,1,2].forEach(function(k){a='';for(i=k;i<TW.length;i+=3)a+=tower(TW[i],k)+streak(TW[i][0],TW[i][2]);h+=Z(L,1600,180,160,a,{c:'s11-li',s:'animation-duration:'+(19+k*5)+'s;animation-delay:-'+(4+k*7)+'s'});
a='';for(i=(k+1)%3;i<TW.length;i+=3)a+=tower(TW[i],k+3);h+=Z(L,1600,180,160,a,{c:'s11-li',s:'animation-duration:'+(27-k*3)+'s;animation-delay:-'+(15+k*4)+'s'})});
h+=L(768,132,64,64,C(32,32,32,'gl'),{c:'s11-br',s:'transform-origin:50% 50%'});
h+=L(740,140,120,156,G('translate(60 156)',baiterek()));
h+=Z(L,1600,255,43,trees(0,1240,B,'k2',9)+trees(1510,1590,B,'k2',9));
/* river with the city upside down in it */
h+=Z(L,1600,290,70,R(0,B,1600,64,'r1')+'<g opacity=".3" transform="matrix(1 0 0 -.42 0 '+(B*1.42)+')">'+city()+G('translate(800 '+B+')',baiterek())+'</g>'+R(0,B,1262,2.5,'k1')+R(1500,B,100,2.5,'k1')+P(W(58,B-1,16,1,78,1,2.4,2.4),'wn')+P(W(58.4,B+4,16,1,78,1,1.6,17),'wn',' opacity=".35"')+P('M0 322H1600V360H0Z','r2',' opacity=".55"'));
[[60,310,700,40,9],[420,326,760,47,20],[900,314,640,43,31]].forEach(function(q,n){var d='',m=n===1?9:8;for(i=0;i<m;i++)d+='M'+(i*q[2]/m+(i*37)%30)+' '+((i*11)%22)+'h'+(16+(i*29)%66);h+=L(q[0],q[1],q[2],26,S(d,'r3',1.3,' stroke-linecap="round"'),{c:'s11-wv',s:'animation-duration:'+(13+n*3)+'s;animation-delay:-'+q[4]+'s'})});
/* light railway on the embankment and over the river */
h+=L(1064,257,168,17,'<rect width="168" height="17" rx="6" fill="'+v('t1')+'"/>'+R(0,11,168,3,'g1')+P(W(9,3.5,17,1,9.2,1,7.2,5.5),'w')+R(55,0,1.4,17,'m2')+R(111,0,1.4,17,'m2')+R(14,54,140,1.8,'w',' opacity=".4" rx="1"'),{c:'s11-tr'});
a='';for(i=20;i<1600;i+=78)if(i<1250||i>1510)a+='M'+(i-4)+' 279h12l-3.5 4v14h-5v-14z';
h+=Z(L,1600,215,95,P(a+'M1254 280h9v26h-9zM1500 280h9v26h-9z','k1')+S('M1258 274Q1381 176 1504 274','k1',4.5)+S([1284,1308,1332,1356,1381,1406,1430,1454,1478].map(function(x){var t=(x-1258)/246;return 'M'+x+' 274V'+(274-196*t*(1-t))}).join(''),'k1',1.2)+R(0,274.5,1600,4,'k1')+R(0,273.5,1600,1.5,'k3')+[[-20,40],[214,290],[596,636],[850,872],[1078,1110],[1540,1570]].map(function(q){return trees(q[0],q[1],B,'k4',10)}).join(''));
[[452,11,3,7.3],[1118,10,1,8.7],[262,13,5,6.6],[1330,13,2,7.9]].forEach(function(q){h+=L(q[0],298,66,60,reeds(q[1],'n1'),{c:'s11-sw',s:'animation-duration:'+q[3]+'s;animation-delay:-'+q[2]+'s'})});
/* our bank */
h+=Z(L,1600,325,35,P('M0 338Q300 330 620 343T1180 345T1600 334V360H0Z','n1')+P('M0 349Q400 342 800 352T1600 346V360H0Z','n2'));
return h},

/* the glass quarter on the embankment */
left:function(L){var h='',i,Y=848,k,a;
function big(q){return W(5,516,6,25,14.6,13,10.6,7,q)}
/* the Northern Lights: three houses whose sides swing like a ribbon */
function side(m,t){var d='',n;for(n=0;n<3;n++)d+='c'+(n%2?-5:5)+' '+t*m*.36+' '+(n%2?-5:5)+' '+t*m*.64+' 0 '+t*m;return d}
function wave(x,y,w,f){var d='',t,o;for(t=y+30;t<Y-12;t+=11){o=x+3.7*Math.sin((t-y)/(Y-y)*9.42);d+='M'+(o+4).toFixed(1)+' '+(t+5)+'L'+(o+w-4).toFixed(1)+' '+t}
return P('M'+x+' '+(y+18)+'L'+(x+w)+' '+y+side((Y-y)/3,1)+'H'+x+side((Y-y-18)/3,-1)+'Z',f)+S(d,'aw',2.4)}
function lit(x,y,w,q,n){var d='',t,j=0,o;for(t=y+30;t<Y-12;t+=11){j++;if((j*5+n)%7<2){o=x+3.7*Math.sin((t-y)/(Y-y)*9.42)+4+(j*q%3)*(w-20)/2;d+='M'+o.toFixed(1)+' '+(t+5-(o-x)*.12).toFixed(1)+'l12 -1.5'}}return S(d,'al',2.6)}
h+=L(0,480,360,420,P('M0 420V268H112V238H136V262H196V230H212V222H232V262H262V246H288V276H312V254H334V282H360V420Z','a1'));
h+=L(96,548,170,22,cloud(170,22,'ac'),{c:'s11-go',s:'--f:-290;--t:290;animation-duration:92s;animation-delay:-44s'});
h+=L(196,604,110,14,cloud(110,14,'ac'),{c:'s11-go',s:'--f:-320;--t:190;animation-duration:76s;animation-delay:-52s'});
h+=Z(L,360,480,420,wave(234,666,38,'a2')+wave(176,612,42,'a3')+wave(112,556,48,'a4'));
h+=Z(L,360,480,420,lit(112,556,48,1,2)+lit(234,666,38,2,4),{c:'s11-li',s:'animation-duration:27s;animation-delay:-6s'});
h+=Z(L,360,480,420,lit(176,612,42,2,1)+lit(112,556,48,2,5),{c:'s11-li',s:'animation-duration:33s;animation-delay:-19s'});
h+=Z(L,360,480,420,P('M0 502L62 484L94 498V848H0Z','a5')+P('M62 484L94 498V848H62Z','a4')+P(big(),'aw')+P(big(pick(5,3)),'al',' opacity=".7"'));
for(k=0;k<3;k++)h+=Z(L,360,480,420,P(big(pick(k*2,3)),'al'),{c:'s11-li',s:'animation-duration:'+(24+k*5)+'s;animation-delay:-'+(3+k*9)+'s'});
h+=Z(L,360,480,420,trees(100,340,Y,'a6',11)+R(0,Y,360,52,'a7')+R(0,Y-1,360,5,'a8')+P(W(20,Y-52,5,1,82,1,1.8,52)+W(14,Y-53,5,1,82,1,14,1.8),'a8')+P(W(13,Y-51,5,1,82,1,6,2.2),'al'));
for(k=0;k<2;k++){a='';for(i=0;i<6;i++)a+='M'+(i*62+k*24)+' '+(3+(i*13+k*7)%24)+'h'+(18+(i*17)%34);h+=L(0,862,360,30,S(a,'a9',1.4,' stroke-linecap="round"'),{c:'s11-wv',s:'animation-duration:'+(15+k*4)+'s;animation-delay:-'+k*7+'s'})}
return h},

/* outside the city: wind turbines, solar panels, the skyline far away */
right:function(L){var h='',i;
function row(x,y,w,n,t){var s='',i,a=w*.62;for(i=0;i<n;i++)s+=R(i*w*1.06,-a,w,a,'ap')+P(W(i*w*1.06+w/3,-a,2,1,w/3,1,.9,a),'a9');
return P(W(x+w*.2,y-a*.2,n,1,w*1.06,1,w*.05,a*.55),'a8')+G('matrix(1 0 -.42 1 '+x+' '+y+')',s+P(W(0,-a,1,2,1,a/2,n*w*1.06-w*.06,1),'a9'))}
h+=Z(L,360,480,420,C(232,640,52,'ah')+C(232,640,31,'ai'));
h+=L(120,596,180,22,cloud(180,22,'ac'),{c:'s11-go',s:'--f:-310;--t:260;animation-duration:98s;animation-delay:-58s'});
h+=L(230,560,54,6,P('M0 3L44 2V4Z','ac')+C(47,3,1.9,'al'),{c:'s11-go',s:'--f:-300;--t:150;animation-duration:64s;animation-delay:-34s'});
h+=Z(L,360,480,420,P('M0 800V752H40V738H58V756H96V744H112V728H126V752H190V742H204V726H220V750H250V800Z','a1')+G('translate(158 772) scale(.4)',P('M-6 0L-6 -80L-34 -138H34L6 -80L6 0Z','a2')+C(0,-136,20,'a2')));
h+=Z(L,360,480,420,P('M0 790Q110 752 210 774T360 742V900H0Z','a2')+mast(343,716,756,30,'ak'));
h+=rotor(L,343,716,32,19,4,'ak');
h+=Z(L,360,480,420,P('M0 822Q120 806 200 786T360 772V900H0Z','a3')+mast(206,690,790,48,'ak')+mast(290,628,784,74,'ak'));
h+=rotor(L,206,690,48,25,9,'ak')+rotor(L,290,628,76,34,17,'ak');
h+=Z(L,360,480,420,P('M0 846Q150 812 360 800V900H0Z','a4')+row(112,832,20,13)+P('M0 862Q180 830 360 826V900H0Z','a5')+row(96,858,30,9)+row(74,893,44,7));
[[306,11,2],[36,9,6]].forEach(function(q,k){h+=L(q[0],850,56,60,reeds(q[1],'a8'),{c:'s11-sw',s:'animation-duration:'+(7+k*.9)+'s;animation-delay:-'+q[2]+'s'})});
return h}}})();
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
