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
/* 10: silver with rose quartz, the crafts of the steppe. Emblem: the ornament қошқар мүйіз, ram's horns */
TS.look=(function(){var M=TS.mat,c=M.c,p=M.p,V='#5f2a33';
function leaf(l,w,m){return '<path d="M0 9L'+w*.35+' 0C'+w*1.500+' -'+l*.4+' '+w+' -'+l*.62+' 0 -'+l+'C-'+w+' -'+l*.62+' -'+w*1.500+' -'+l*.4+' -'+w*.35+' 0Z" fill="'+V+'"'+(m?' stroke="'+V+'" stroke-width="1.900"':'')+'/>'}
var horn='M16 28.500V14.800C16 8.300 11.800 4.700 7.900 5.700 3.800 6.800 2.900 12 6.100 14.200 8.900 16.100 12.300 13.900 11.600 11.200 11.100 9.500 8.900 9.600 8.700 11.100M16 14.800C16 8.300 20.200 4.700 24.100 5.700 28.200 6.800 29.100 12 25.900 14.200 23.100 16.100 19.700 13.900 20.400 11.200 20.900 9.500 23.100 9.600 23.300 11.100M16 26C15.800 22 13.300 19.800 10.700 20.500 8 21.200 7.700 24.700 10 25.600 11.400 26.100 12.600 25 12.200 23.800M16 26C16.200 22 18.700 19.800 21.300 20.500 24 21.200 24.300 24.700 22 25.600 20.600 26.100 19.400 25 19.800 23.800';
return {n:10,defs:M.g('k1','#f7f2f2','#c6b7ba')+M.g('k2','#d9cccf','#f6f0f1')+M.g('k3','#d9718f','#9c3a5a'),
mark:'<path fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" d="'+horn+'"/>',
art:'<rect x="22" y="4" width="96" height="93" rx="9" fill="#9a868c"/><rect x="22" y="3" width="96" height="92" rx="9" fill="url(#k1)"/><rect x="25.500" y="6.500" width="89" height="85" rx="6.500" fill="none" stroke="#9a868c" stroke-width=".9"/>'+p('M34 16.500H88M34 24H70',0,'#8a4a60',2.200,' stroke-linecap="round"')+[34,48.500,63,77.500].map(function(y,i){return '<rect x="32" y="'+y+'" width="76" height="10.500" rx="3" '+(i===1?'fill="#3a7d4c"':'fill="#fffafa" stroke="#b9a3a9" stroke-width=".9"')+'/>'}).join('')+p('M95.500 53.700l2.800 2.800 5-5.600',0,'#fff',2.200,' stroke-linecap="round" stroke-linejoin="round"'),
clock:{
body:'<ellipse cx="120" cy="153" rx="94" ry="2.800" fill="#5f2a33" opacity=".16"/><g class="cc-btn l">'+p('M60 25V15A5 5 0 0 1 65 10H73A5 5 0 0 1 78 15V25Z','url(#k3)')+'</g><g class="cc-btn r">'+p('M162 25V15A5 5 0 0 1 167 10H175A5 5 0 0 1 180 15V25Z','url(#k3)')+'</g>'+
p('M120 17C128 23 140 21.500 171 21.500 205 21.500 223 42 227 68L235 83 227 98C223 124 205 144.500 171 144.500 140 144.500 128 143 120 149 112 143 100 144.500 69 144.500 35 144.500 17 124 13 98L5 83 13 68C17 42 35 21.500 69 21.500 100 21.500 112 23 120 17Z','url(#k1)','#9a868c',1)+p('M120 22.500C129 27.500 142 26 171 26 202 26 218.500 45 222.500 69.500L229.500 83 222.500 96.500C218.500 121 202 140 171 140 142 140 129 138.500 120 143.500 111 138.500 98 140 69 140 38 140 21.500 121 17.500 96.500L10.500 83 17.500 69.500C21.500 45 38 26 69 26 98 26 111 27.500 120 22.500Z',0,'#9a868c',.8)+
'<g transform="translate(106.500 32.500) scale(.84)">'+p(horn,0,'#8a6672',1.700,' stroke-linecap="round"')+'</g>',
mini:p('M52 5C58 10 66 9 78 9A22 22 0 0 1 100 31V88A22 22 0 0 1 78 110H26A22 22 0 0 1 4 88V31A22 22 0 0 1 26 9C38 9 46 10 52 5Z','url(#k1)','#9a868c',1.500),
face:function(x,y,r,k,m){return c(x,y,r+4.800*k,'url(#k2)','#9a868c'?' stroke="#9a868c" stroke-width="1"':'')+c(x,y,r,'#ffffff')+(m?'':c(x,y,r-7.500,'none',' stroke="#cdbcc0" stroke-width=".7"'))+M.ticks(x,y,r-(m?3:1.800),m,{l:m?7:5.200,w:1.700,c:V},{l:2.600,w:.7,c:'#9a868c'})+(m?'':M.num(x,y,r-14.800,V,'font-family="Literata,serif" font-weight="600" font-size="10"',['XII',0,0,'III',0,0,'VI',0,0,'IX']))},
hands:function(m){return [leaf(20,2.700,m),leaf(33,2,m)]},pin:function(x,y,k){return c(x,y,2.700*k,'#d9718f',' stroke="'+V+'" stroke-width=".8"')},flag:['#2f7d55','#1c5238']}};
})();
TS.look.ui={"topics":"<path d=\"M12 21V7C12 5.89543 12.8954 5 14 5H21.4C21.7314 5 22 5.26863 22 5.6V18.7143\"/><path d=\"M12 21V7C12 5.89543 11.1046 5 10 5H2.6C2.26863 5 2 5.26863 2 5.6V18.7143\"/><path d=\"M14 19L22 19\"/><path d=\"M10 19L2 19\"/><path d=\"M12 21C12 19.8954 12.8954 19 14 19\"/><path d=\"M12 21C12 19.8954 11.1046 19 10 19\"/>","mock":"<path d=\"M12 12C15.866 12 19 8.86599 19 5H5C5 8.86599 8.13401 12 12 12ZM12 12C15.866 12 19 15.134 19 19H5C5 15.134 8.13401 12 12 12Z\"/><path d=\"M5 2L12 2L19 2\"/><path d=\"M5 22H12L19 22\"/>","terms":"<path d=\"M6 6L14 6\"/><path d=\"M6 10H18\"/><path d=\"M13 14L18 14\"/><path d=\"M13 18L18 18\"/><path d=\"M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H18.2515C18.4106 2 18.5632 2.06321 18.6757 2.17574L21.8243 5.32426C21.9368 5.43679 22 5.5894 22 5.74853V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z\"/><path d=\"M6 18V14H9V18H6Z\"/><path d=\"M18 2V5.4C18 5.73137 18.2686 6 18.6 6H22\"/>","me":"<path d=\"M5 20V19C5 15.134 8.13401 12 12 12V12C15.866 12 19 15.134 19 19V20\"/><path d=\"M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z\"/>","out":"<path d=\"M12 12H19M19 12L16 15M19 12L16 9\"/><path d=\"M19 6V5C19 3.89543 18.1046 3 17 3H7C5.89543 3 5 3.89543 5 5V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V18\"/>","cloud":"<path d=\"M8 18L11 21L16 16\"/><path d=\"M20 17.6073C21.4937 17.0221 23 15.6889 23 13C23 9 19.6667 8 18 8C18 6 18 2 12 2C6 2 6 6 6 8C4.33333 8 1 9 1 13C1 15.6889 2.50628 17.0221 4 17.6073\"/>","find":"<path d=\"M17 17L21 21\"/><path d=\"M3 11C3 15.4183 6.58172 19 11 19C13.213 19 15.2161 18.1015 16.6644 16.6493C18.1077 15.2022 19 13.2053 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11Z\"/>","play":"<path d=\"M6.90588 4.53682C6.50592 4.2998 6 4.58808 6 5.05299V18.947C6 19.4119 6.50592 19.7002 6.90588 19.4632L18.629 12.5162C19.0211 12.2838 19.0211 11.7162 18.629 11.4838L6.90588 4.53682Z\"/>","list":"<path d=\"M9 6L20 6\"/><path d=\"M5 6.01L5.01 5.99889\"/><path d=\"M5 12.01L5.01 11.9989\"/><path d=\"M3.80005 17.8L4.60005 18.6L6.60004 16.6\"/><path d=\"M9 12L20 12\"/><path d=\"M9 18L20 18\"/>","x":"<path d=\"M6.75827 17.2426L12.0009 12M17.2435 6.75736L12.0009 12M12.0009 12L6.75827 6.75736M12.0009 12L17.2435 17.2426\"/>","left":"<path d=\"M15 6L9 12L15 18\"/>","right":"<path d=\"M9 6L15 12L9 18\"/>","repeat":"<path d=\"M21.8883 13.5C21.1645 18.3113 17.013 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C16.1006 2 19.6248 4.46819 21.1679 8\"/><path d=\"M17 8H21.4C21.7314 8 22 7.73137 22 7.4V3\"/>","grid":"<path d=\"M14 20.4V14.6C14 14.2686 14.2686 14 14.6 14H20.4C20.7314 14 21 14.2686 21 14.6V20.4C21 20.7314 20.7314 21 20.4 21H14.6C14.2686 21 14 20.7314 14 20.4Z\"/><path d=\"M3 20.4V14.6C3 14.2686 3.26863 14 3.6 14H9.4C9.73137 14 10 14.2686 10 14.6V20.4C10 20.7314 9.73137 21 9.4 21H3.6C3.26863 21 3 20.7314 3 20.4Z\"/><path d=\"M14 9.4V3.6C14 3.26863 14.2686 3 14.6 3H20.4C20.7314 3 21 3.26863 21 3.6V9.4C21 9.73137 20.7314 10 20.4 10H14.6C14.2686 10 14 9.73137 14 9.4Z\"/><path d=\"M3 9.4V3.6C3 3.26863 3.26863 3 3.6 3H9.4C9.73137 3 10 3.26863 10 3.6V9.4C10 9.73137 9.73137 10 9.4 10H3.6C3.26863 10 3 9.73137 3 9.4Z\"/>","flag":"<path d=\"M5 15L5.95039 4.54568C5.97849 4.23663 6.23761 4 6.54793 4H20.343C20.6958 4 20.9725 4.30295 20.9405 4.65432L20.0496 14.4543C20.0215 14.7634 19.7624 15 19.4521 15H5ZM5 15L4.4 21\"/>","blank":"<path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/>","trash":"<path d=\"M20 9L18.005 20.3463C17.8369 21.3026 17.0062 22 16.0353 22H7.96474C6.99379 22 6.1631 21.3026 5.99496 20.3463L4 9\"/><path d=\"M21 6L15.375 6M3 6L8.625 6M8.625 6V4C8.625 2.89543 9.52043 2 10.625 2H13.375C14.4796 2 15.375 2.89543 15.375 4V6M8.625 6L15.375 6\"/>","check":"<path d=\"M7 12.5L10 15.5L17 8.5\"/><path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/>","paper":"<path d=\"M4 21.4V2.6C4 2.26863 4.26863 2 4.6 2H16.2515C16.4106 2 16.5632 2.06321 16.6757 2.17574L19.8243 5.32426C19.9368 5.43679 20 5.5894 20 5.74853V21.4C20 21.7314 19.7314 22 19.4 22H4.6C4.26863 22 4 21.7314 4 21.4Z\"/><path d=\"M8 10L16 10\"/><path d=\"M8 18L16 18\"/><path d=\"M8 14L12 14\"/><path d=\"M16 2V5.4C16 5.73137 16.2686 6 16.6 6H20\"/>","home":"<path d=\"M2 8L11.7317 3.13416C11.9006 3.04971 12.0994 3.0497 12.2683 3.13416L22 8\"/><path d=\"M20 11V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V11\"/>","clock":"<path d=\"M12 6L12 12L18 12\"/><path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/>","shuffle":"<path d=\"M22 6.99999C19 6.99999 13.5 6.99999 11.5 12.5C9.5 18 5 18 2 18\"/><path d=\"M20 5C20 5 21.219 6.21895 22 7C21.219 7.78105 20 9 20 9\"/><path d=\"M22 18C19 18 13.5 18 11.5 12.5C9.5 6.99999 5 7.00001 2 7\"/><path d=\"M20 20C20 20 21.219 18.781 22 18C21.219 17.219 20 16 20 16\"/>","bulb":"<path d=\"M9 18H15\"/><path d=\"M10 21H14\"/><path d=\"M9.00082 15C9.00098 13 8.50098 12.5 7.50082 11.5C6.50067 10.5 6.02422 9.48689 6.00082 8C5.95284 4.95029 8.00067 3 12.0008 3C16.001 3 18.0488 4.95029 18.0008 8C17.9774 9.48689 17.5007 10.5 16.5008 11.5C15.501 12.5 15.001 13 15.0008 15\"/>","compare":"<path d=\"M17 20V4M17 4L20 7M17 4L14 7\"/><path d=\"M7 4V20M7 20L10 17M7 20L4 17\"/>","go":"<path d=\"M3 12L21 12M21 12L12.5 3.5M21 12L12.5 20.5\"/>","plus":"<path d=\"M6 12H12M18 12H12M12 12V6M12 12V18\"/>","chart":"<path d=\"M16 16L16 8\"/><path d=\"M12 16L12 11\"/><path d=\"M8 16L8 13\"/><path d=\"M3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4Z\"/>","star":"<path d=\"M8.58737 8.23597L11.1849 3.00376C11.5183 2.33208 12.4817 2.33208 12.8151 3.00376L15.4126 8.23597L21.2215 9.08017C21.9668 9.18848 22.2638 10.0994 21.7243 10.6219L17.5217 14.6918L18.5135 20.4414C18.6409 21.1798 17.8614 21.7428 17.1945 21.3941L12 18.678L6.80547 21.3941C6.1386 21.7428 5.35909 21.1798 5.48645 20.4414L6.47825 14.6918L2.27575 10.6219C1.73617 10.0994 2.03322 9.18848 2.77852 9.08017L8.58737 8.23597Z\"/>","people":"<path d=\"M1 20V19C1 15.134 4.13401 12 8 12V12C11.866 12 15 15.134 15 19V20\"/><path d=\"M13 14V14C13 11.2386 15.2386 9 18 9V9C20.7614 9 23 11.2386 23 14V14.5\"/><path d=\"M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z\"/><path d=\"M18 9C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6C15 7.65685 16.3431 9 18 9Z\"/>","factory":"<path d=\"M18 10C18 9 17 8 15 8C14.6978 8 14.355 8 14.0002 8C12.3434 8 11 6.65685 11 5V2\"/><path d=\"M18 21H21V12H18V16.5M18 21V16.5M18 21L3 21V17L6.5 14L10.5 16.5L14.5 14L18 16.5\"/><path d=\"M21 10C21 4 17 4 17 4C17 4 21 4.5 21 2\"/>","wheat":"<path d=\"M7 21C7 21 7.5 16.5 11 12.5\"/><path d=\"M19.1297 4.24224L19.7243 10.4167C20.0984 14.3026 17.1849 17.7626 13.2989 18.1367C9.486 18.5039 6.03191 15.7168 5.66477 11.9039C5.29763 8.09099 8.09098 4.70237 11.9039 4.33523L18.475 3.70251C18.8048 3.67074 19.098 3.91239 19.1297 4.24224Z\"/>","pause":"<path d=\"M6 18.4V5.6C6 5.26863 6.26863 5 6.6 5H9.4C9.73137 5 10 5.26863 10 5.6V18.4C10 18.7314 9.73137 19 9.4 19H6.6C6.26863 19 6 18.7314 6 18.4Z\"/><path d=\"M14 18.4V5.6C14 5.26863 14.2686 5 14.6 5H17.4C17.7314 5 18 5.26863 18 5.6V18.4C18 18.7314 17.7314 19 17.4 19H14.6C14.2686 19 14 18.7314 14 18.4Z\"/>","mega":"<path d=\"M14 14V6M14 14L20.1023 17.487C20.5023 17.7156 21 17.4268 21 16.9661V3.03391C21 2.57321 20.5023 2.28439 20.1023 2.51296L14 6M14 14H7C4.79086 14 3 12.2091 3 10V10C3 7.79086 4.79086 6 7 6H14\"/><path d=\"M7.75716 19.3001L7 14H11L11.6772 18.7401C11.8476 19.9329 10.922 21 9.71716 21C8.73186 21 7.8965 20.2755 7.75716 19.3001Z\"/>","shield":"<path d=\"M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z\"/>"};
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

/* grade 10: spring in the steppe below the Tian Shan */
TS.scene=(function(){
function P(d,f,x){return '<path d="'+d+'" fill="'+(f?'var(--s10-'+f+')':'none')+'"'+(x||'')+'/>'}
function S(d,f,w,x){return P(d,'',' stroke="var(--s10-'+f+')" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(x||''))}
function G(x,y,s,r,i){return '<g transform="translate('+x+' '+y+')'+(r?' rotate('+r+')':'')+' scale('+s+')">'+i+'</g>'}
function rnd(n){return function(){n=(n*16807)%2147483647;return n/2147483647}}
function O(x,y,r){return 'M'+(x-r).toFixed(1)+' '+y.toFixed(1)+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+-2*r+' 0'}
function T(d,b){return 'animation-duration:'+d+'s;animation-delay:-'+b+'s'}

/* a mountain: lit face, shaded face, snow on both */
function pk(x,y,l,r,b,c){
var H=b-y,k=(x%7-3)/90;function p(a){return a.map(function(q){return Math.round(x+(q[0]+(q[1]%1?k*Math.sin(q[1]*20):0))*(q[0]<0?l:r))+' '+Math.round(y+q[1]*H)}).join('L')}
var L=[[0,0],[-.13,.13],[-.2,.26],[-.38,.4],[-.5,.58],[-.76,.78],[-1,1]],R=[[0,0],[.1,.15],[.24,.25],[.36,.44],[.6,.6],[.74,.79],[1,1]],M=[[.04,1],[.12,.78],[.02,.6],[.09,.42],[-.02,.27],[.05,.14]];
return P('M'+p(L.concat(M))+'Z',c)+P('M'+p(R.concat(M))+'Z',c+'s')+
P('M'+p([[0,0],[-.13,.13],[-.2,.26],[-.38,.4],[-.44,.5],[-.31,.46],[-.27,.6],[-.18,.45],[-.12,.68],[-.05,.47],[.06,.55],[.09,.42],[-.02,.27],[.05,.14]])+'Z','sn')+
P('M'+p([[0,0],[.1,.15],[.24,.25],[.36,.44],[.27,.4],[.24,.54],[.17,.38],[.09,.42],[-.02,.27],[.05,.14]])+'Z','sns')}

/* Greig tulip: pointed petals, the outer ones bent outwards; 0 0 is where the stem ends */
function head(c){return P('M-19-8C-25-38-15-58-11-68C-2-56 4-34 0-8ZM19-8C25-38 15-58 12-66C2-56-4-34 0-8Z',c+'d')+
P('M0 0C-22-1-33-16-32-36C-31-52-35-62-43-72C-24-69-11-50-5-26C-2-14 0-6 0 0Z',c)+P('M0 0C22-1 33-16 32-36C31-52 35-62 43-72C24-69 11-50 5-26C2-14 0-6 0 0Z',c+'d')+
P('M0 2C-17-2-22-20-18-38C-15-52-6-62 0-74C6-62 15-52 18-38C22-20 17-2 0 2Z',c+'l')+P('M0 2C17-2 22-20 18-38C15-52 6-62 0-74C4-50 4-22 0 2Z',c)}
/* tulip: foot, height, size, colour, lean, seconds, delay, width */
function tu(b,a){var x=a[0],h=a[1],s=a[2],c=a[3],n=a[4],w=Math.round(92*s),H=Math.round(h+76*s),m=w/2,y=76*s;
return L(x-m,b-H,w,H,S('M'+m+' '+H+'C'+m+' '+(H-h*.45)+' '+(m-n*.4)+' '+(H-h*.7)+' '+(m+n)+' '+y,'st',5.5*s)+G(m+n,y,s,n*1.1,'<g transform="scale('+(a[7]||1)+' 1)">'+head(c)+'</g>'),{c:'s10-w',s:T(a[5],a[6])})}
/* its leaf: broad, a wavy edge, dark dashes */
var V='C-42-105-34-92-24-82C-12-70-14-56-4-44C6-30 8-14 4 0Z';
function F(x,y,s,r,m){return G(x,y,(m?-s:s)+' '+s,r,P('M4 0C-10-8-24-18-26-34C-28-46-40-52-41-66C-42-80-54-88-60-112'+V,'lf')+P('M4 0C-2-30-26-62-60-112'+V,'lfd')+
S('M-19-28l-5-9M-10-18l-6-10M-31-52l-4-9M-24-50l-5-9M-41-74l-4-9M-15-34l-5-9','lfs',2.4,' opacity=".5"'))}
function B(x,y,s){return G(x,y,s,0,P('M-9 0C-10-18-17-32-27-42C-13-36-5-20-3 0ZM-4 0C-5-24-3-44 4-60C6-42 4-20 3 0ZM2 0C4-16 12-30 25-38C15-26 10-12 8 0Z','g3'))}

/* blossom: many small dots in three tones, lit from the left */
function bloom(a,seed,k){var q=rnd(seed),t=['','',''];
a.forEach(function(c){for(var i=0;i<c[4];i++){var u=q()*6.283,v=Math.sqrt(q()),x=Math.cos(u)*v,y=Math.sin(u)*v,z=-x*.45-y*.8+q()*.9-.45;t[z<-.25?0:z<.38?1:2]+=O(c[0]+x*c[2],c[1]+y*c[3],Math.round((3.6+q()*3.6)*(k||1)))}});
return P(t[0],'b3')+P(t[1],'b2')+P(t[2],'b1')}
function tree(seed){return S('M116 222C120 196 112 178 118 160','br',13)+S('M118 164C104 142 78 136 56 112M118 162C124 134 116 112 122 78','br',7.5)+S('M119 160C140 140 166 138 188 108M78 130C72 112 78 96 72 78M120 112C136 96 150 88 154 62M160 134C170 128 192 134 208 128M58 114C46 112 36 116 26 110','br',4.4)+
bloom([[52,104,38,20,46],[78,70,34,24,52],[122,48,38,26,62],[162,64,32,22,48],[190,102,34,20,44],[112,90,22,12,18],[24,112,16,9,14],[212,126,15,9,12],[148,104,18,9,12]],seed)}
function pt(w,h,n,seed,s){var q=rnd(seed),r='';for(var i=0;i<n;i++)r+=G(Math.round(w*(i+.2+q()*.6)/n),Math.round(q()*h),s*(.8+q()*.5),Math.round(q()*180),P('M0 0C4-5 11-5 14 0C10 4 4 4 0 0Z',i%3?'b2':'b1'));return r}

/* demoiselle crane, its wings are two pieces */
var W='M72 62C74 40 62 8 36-14C36-7 37-2 38 1L27-8C29 0 31 5 33 9L20 3C23 11 26 15 29 19L18 16C26 34 36 52 48 62Z',WT='M36-14C36-7 37-2 38 1L27-8C29 0 31 5 33 9L20 3C23 11 26 15 29 19L18 16C22 26 27 34 32 42C36 30 46 6 36-14Z';
function crane(x,y,s,d){return L(x,y,112,100,S('M36 64L4 70','c2',2.2)+P('M30 66C38 56 54 53 68 56C80 58 88 53 97 50C99 47 104 47 105 50L113 53L104 53.500C94 56 86 63 74 64C60 69 44 69 30 66Z','c1')+S('M78 60C87 59 92 54 99 51.500','c2',2.6),
{s:'scale:'+s,k:L(9,-8,112,66,P(W,'c2'),{c:'s10-f',s:T(4.8,d)+';opacity:.55'})+L(0,-4,112,62,P(W,'c1')+P(WT,'c2'),{c:'s10-f',s:T(4.8,d)})})}

function kg(x,y,w,h,c){return P('M'+(x-w)+' '+y+'C'+(x-w*.55)+' '+(y-h*.35)+' '+(x-w*.45)+' '+(y-h)+' '+x+' '+(y-h)+'S'+(x+w*.55)+' '+(y-h*.35)+' '+(x+w)+' '+y+'Z',c)+
P('M'+(x+w*.08)+' '+(y-h)+'C'+(x+w*.45)+' '+(y-h*.96)+' '+(x+w*.55)+' '+(y-h*.35)+' '+(x+w)+' '+y+'H'+(x-w*.1)+'C'+(x+w*.3)+' '+(y-h*.12)+' '+(x+w*.42)+' '+(y-h*.7)+' '+(x+w*.08)+' '+(y-h)+'Z',c+'s')}
function stones(x,y,w){var d='';for(var i=0;i<11;i++){var a=i*3.14/10;d+='M'+(x-Math.cos(a)*w-5).toFixed(1)+' '+(y+Math.sin(a)*7+2).toFixed(1)+'q1-6 5-6t6 6Z'}return P(d,'r0')}
/* rock drawings as at Tamgaly */
var ibex=S('M20 34C30 29 42 30 54 30L66 17','gl',8)+S('M66 16L77 20M19 35L14 57M26 35L27 57M48 33L46 57M55 32L59 57M18 32L9 25M71 22L70 29','gl',4.4)+S('M67 14C60-8 34-14 12 4','gl',4.6)+S('M62 16C55 1 38-3 24 8','gl',3.4);
function sunman(){var r='';for(var i=0;i<12;i++)r+=G(0,0,1,i*30,'<path d="M0-21V-28"/>');return '<g stroke="var(--s10-gl)" stroke-width="4" stroke-linecap="round" fill="none"><circle r="17"/><circle r="8" stroke-width="3.500"/>'+r+'<path d="M0 18V58M0 30L-20 40L-24 28M0 30L20 40L24 28M0 58L-13 82M0 58L13 82"/></g>'}
function rock(w,h){return P('M0 '+h+'L'+w*.05+' '+h*.42+'L'+w*.2+' '+h*.12+'L'+w*.56+' 0L'+w*.8+' '+h*.1+'L'+w*.94+' '+h*.46+'L'+w+' '+h+'Z','r1')+P('M'+w*.8+' '+h*.1+'L'+w*.94+' '+h*.46+'L'+w+' '+h+'H'+w*.8+'L'+w*.83+' '+h*.5+'Z','r2')+P('M'+w*.2+' '+h*.12+'L'+w*.56+' 0L'+w*.8+' '+h*.1+'L'+w*.5+' '+h*.13+'Z','r0')}
/* a felt round with ram's horns, koshkar muiiz */
function medal(){var r='',i,h='M0-6V-30M0-28C-4-46-27-46-27-30C-27-20-14-19-14-28M0-28C4-46 27-46 27-30C27-20 14-19 14-28';for(i=0;i<4;i++)r+=G(0,0,1,i*90,S(h,'t1',5.5));for(i=0;i<4;i++)r+=G(0,0,1,i*90+45,P('M0-14L6-26L0-38L-6-26Z','lfd'));for(i=0;i<24;i++)r+=G(0,0,1,i*15,P('M-5-54L0-62L5-54Z','t2d'));return G(66,66,1,0,'<circle r="64" fill="var(--s10-sun)"/><circle r="53" fill="none" stroke="var(--s10-t2d)" stroke-width="2"/>'+r)}
/* dombra: drop body, long neck with tied frets, two strings, two pegs */
function dombra(){var f='',y=-116,d=11;while(y>-216){f+='M-5 '+y.toFixed(1)+'h10';y-=d;d*=.955}var B='M0 0C-26 0-35-20-34-42C-33-66-15-84-5-110H5C15-84 33-66 34-42C35-20 26 0 0 0Z';
return G(36,250,1,0,P(B,'w2')+G(0,-5,.88,0,P(B,'w1'))+P('M0-5C8-30 8-70 0-100H4C13-76 29-60 30-42C31-20 22-5 0-5Z','w0')+P('M-5-104H5V-218L7-246C4-250-4-250-7-246L-5-218Z','w3')+S('M-6-238H-13M6-230H13','w3',4)+S(f,'w1',1.3)+'<circle cy="-56" r="3.600" fill="var(--s10-w3)"/>'+P('M-10-24H10L8-28H-8Z','w3')+S('M-1.700-236L-2.500-10M1.700-228L2.500-10','gl',.9))}
/* apple blossom: five petals, buds, young leaves */
function fl(x,y,s,r){var p='',i;for(i=0;i<5;i++)p+=G(0,0,1,i*72,P('M0 0C-9-4-10-15-4-18C-2-19-1-17 0-16C1-17 2-19 4-18C10-15 9-4 0 0Z',i%2?'b1':'b0'));return G(x,y,s,r,p+P(O(0,0,3.6),'t2d')+P(O(-3,-5,1.2)+O(3,-5,1.2)+O(5,2,1.2)+O(-5,2,1.2)+O(0,6,1.2),'b3'))}
function cl(a){return a.map(function(c,i){return G(c[0],c[1],c[2],i*47,P('M0 0C-14-6-24-4-32-14C-20-24-6-14 0 0ZM0 0C4 14 0 24 8 34C20 24 14 8 0 0Z','lf')+S('M0 0L20-20M0 0L-18 16','st',2)+P(O(21,-22,5)+O(-19,17,4.4),'t2')+fl(-10,-8,1.2,10)+fl(12,8,1.35,40))}).join('')}
function fd(seed,x,w,y,h,n,r){var q=rnd(seed),a='',b='';for(var i=0;i<n;i++){var s=O(x+q()*w,y+q()*h,r);if(i%3)a+=s;else b+=s}return P(a,'t1')+P(b,'t1l')}
function wild(seed,x,w,y,h,n,z){var q=rnd(seed),a='',b='',c='';for(var i=0;i<n;i++){var X=(x+w*(i+q()*.9)/n).toFixed(1),Y=(y+q()*h).toFixed(1),p='M'+X+' '+Y+'c-3 0-4.500-3-4.500-8.500l2.700 2.600 1.800-4 1.800 4 2.700-2.600c0 5.500-1.500 8.500-4.500 8.500Z';c+='M'+X+' '+Y+'v7l-5-5m5 5l5-4';if(i%3)a+=p;else b+=p}return S(c,'g3',1.5,' opacity=".6"')+P(a,'t1')+P(b,'t2l')}
function spruce(a){return a.map(function(t){var h=t[2],w=h*.2;return 'M'+t[0]+' '+(t[1]-h)+'L'+(t[0]+w)+' '+t[1]+'H'+(t[0]-w)+'Z'}).join('')}
var L,r,i,E='V380H0Z',D='V360H0Z';
function Q(a){return L(0,520,360,380,a)}
function N(a){return L(0,0,1600,360,a)}
return {
band:function(l){L=l;r='';
r+=L(420,78,150,150,'<circle cx="75" cy="75" r="66" fill="var(--s10-sun)"/>',{c:'s10-day'})+L(682,76,70,70,'<circle cx="35" cy="35" r="23" fill="var(--s10-sun)"/>',{c:'s10-nt'});
r+=N(P('M0 212L90 176L160 196L250 158L330 190L420 166L520 196L600 170L690 192L1000 176L1110 190L1190 160L1280 188L1370 158L1480 190L1600 164V260H0Z','m0')+
[[30,170,110,120],[290,164,120,120],[165,140,150,130],[395,174,100,120],[520,150,140,130],[1290,160,120,120],[1400,142,140,130],[1545,156,120,130],[1190,136,150,130],[1080,164,110,110],[640,160,110,130],[985,130,140,140],[705,140,130,130]].map(function(t){return pk(t[0],t[1],t[2],t[3],262,'m1')}).join('')+pk(815,98,180,170,266,'m2'));
r+=N(P('M0 238C140 214 260 226 400 236S640 214 780 230S1040 240 1180 222S1440 216 1600 234'+D,'h1')+P(spruce([[34,238,26],[52,240,34],[72,238,24],[560,236,26],[578,236,34],[597,235,28],[612,234,20],[1076,238,24],[1092,237,34],[1110,236,28],[1330,232,24],[1348,231,32],[1366,232,22]]),'sp')+
P('M0 262C180 238 340 250 520 262S900 246 1100 258S1420 240 1600 258'+D,'h2')+kg(690,264,92,40,'k1')+kg(1380,258,110,42,'k1')+kg(230,262,90,36,'k1')+
P('M0 292C220 268 420 284 640 288S1080 272 1300 284S1500 280 1600 286'+D,'h3')+kg(850,288,130,60,'k2')+stones(850,289,122)+fd(77,560,260,272,10,34,1.8)+fd(9,1120,420,268,12,40,1.8)+fd(5,60,420,270,14,40,1.8));
r+=L(912,98,240,222,tree(31),{c:'s10-t',s:T(9,3)})+L(20,96,240,222,tree(53));
r+=L(0,280,1600,80,P('M0 34C200 14 380 22 600 30S980 26 1180 18S1460 22 1600 16V80H0Z','g1')+wild(41,60,1500,34,18,46));
r+=N(G(1118,214,1,0,rock(156,132)+G(24,44,1.26,-2,ibex)));
r+=N(P('M0 344C160 328 420 326 640 338S1060 340 1240 330S1480 336 1600 328'+D,'g2')+
F(470,352,1.1,-4)+F(520,354,1.25,8,1)+F(604,352,1.2,-6)+F(654,352,1.05,6,1)+F(1104,354,.75,-8)+F(1330,352,1,6,1)+F(1376,352,1,-8)+F(180,352,1,0)+F(90,352,1,4,1)+F(1510,352,1,4,1)+F(1010,356,.7,-4));
[[470,136,1,'t1',-9,7,1],[528,162,1.12,'t2',5,8.4,4,.9],[590,136,1.05,'t1',-3,7.6,2.5],[648,112,.95,'t1',9,6.6,5],[700,88,.8,'t2',8,6.2,1.5,.82],[418,104,.85,'t2',-10,6.4,3],
[1096,84,.78,'t1',-8,6.3,2],[1326,136,.95,'t1',-7,7.2,4.4,.86],[1380,100,.85,'t2',9,6.5,.8],[880,62,.62,'t2',4,5.8,3],[934,50,.55,'t1',-4,5.6,1,.8],[1076,48,.6,'t2',-4,5.4,4,.8],[130,130,1,'t1',-6,7.4,2],[190,104,.85,'t2',8,6.6,5],[1490,120,.95,'t1',-7,7,3.3],[1546,150,1,'t2',5,8,1]].forEach(function(t){r+=tu(356,t)});
r+=N(F(500,364,1,-14)+F(566,364,1,16,1)+F(626,364,.9,-16)+F(692,362,.8,18,1)+F(424,362,.8,-10)+F(1350,364,.9,-12)+F(1096,364,.7,14,1)+F(900,364,.55,12,1)+F(140,364,.95,-10)+F(1540,364,1,-6)+
B(760,360,.9)+B(860,362,.7)+B(380,362,.9)+B(1050,362,.8)+B(1160,362,.8)+B(1262,362,.9)+B(1420,362,.9)+B(300,362,.9)+P('M0 352C300 346 500 354 800 350S1300 354 1600 348'+D,'g3'));
for(i=0;i<3;i++)r+=L(830,170,420,90,pt(420,90,7,11+i*7,1),{c:'s10-p',s:T([17,22,26][i],[5,15,12][i])});
r+=L(1010,76,240,120,'',{c:'s10-c',k:crane(0,30,1,.6)+crane(112,0,.84,3)});
return r},
left:function(l){L=l;r='';
r+=Q(pk(60,70,110,130,250,'m1')+pk(300,110,110,90,250,'m1')+pk(180,96,110,120,250,'m1')+P('M0 214C80 196 200 214 360 206'+E,'h1')+P(spruce([[222,212,26],[238,212,36],[254,213,28]]),'sp')+P('M0 244C120 222 240 238 360 232'+E,'h2')+kg(120,254,110,46,'k1')+P('M0 268C120 246 220 262 360 254'+E,'h3')+fd(3,10,340,262,14,40,2)+P('M0 304C140 280 240 300 360 290'+E,'g1')+wild(19,10,340,302,18,12));
r+=L(0,432,270,200,S('M-8 86C40 60 92 66 138 84S214 100 246 88','br',7)+S('M-8 86C40 60 80 64 100 70','br',11)+S('M176 95C196 104 210 122 214 138','br',4)+cl([[240,86,1.1],[196,92,1],[214,142,1.2],[150,78,1.1]]),{c:'s10-b',s:T(9,2),k:
L(40,58,130,110,S('M20 10C40 24 60 44 92 58','br',5)+S('M56 36C58 50 56 60 50 72','br',3.4)+cl([[96,62,1.1],[48,78,1]]),{c:'s10-b2',s:T(7,1)})+
L(18,-34,120,110,S('M20 104C36 78 60 60 88 46','br',5)+S('M44 74C42 58 34 46 26 38','br',3.4)+cl([[92,42,1.2],[24,34,1.1]]),{c:'s10-b2',s:T(8,5)})});
r+=Q(P('M0 352C120 326 240 344 360 334'+E,'g2')+F(60,376,1.7,-6)+F(108,378,1.8,6,1)+F(196,376,1.45,-4)+F(236,376,1.3,8,1));
[[84,212,1.5,'t1',-8,8.4,3,.95],[34,164,1.35,'t2',-6,7.4,1],[150,178,1.4,'t2',6,7.8,5,.88],[214,128,1.25,'t1',8,6.8,2],[276,80,1,'t2',6,6.2,4,.85]].forEach(function(t){r+=tu(898,t)});
r+=Q(F(130,384,1.4,-12)+F(32,384,1.3,14,1)+F(290,384,1,12,1)+B(180,382,1.1)+B(330,382,1)+P('M0 372C120 364 240 370 360 366'+E,'g3'));
for(i=0;i<3;i++)r+=L(20,600,220,150,pt(220,150,4,5+i*9,1.15),{c:'s10-q',s:T([16,21,25][i],[4,14,9][i])});
return r},
right:function(l){L=l;r='';
r+=Q(pk(250,96,130,120,250,'m1')+pk(90,120,90,110,250,'m1')+P('M0 210C120 198 240 216 360 200'+E,'h1')+P('M0 240C120 226 240 240 360 226'+E,'h2')+P(spruce([[30,238,24],[46,238,34],[62,238,26]]),'sp'));
r+=L(112,566,132,132,medal(),{c:'s10-r'});
r+=Q(P('M0 270C120 250 240 262 360 246'+E,'h3')+fd(8,10,330,262,12,30,2)+P('M0 306C140 286 240 300 360 288'+E,'g1')+wild(23,0,120,306,16,5)+G(118,176,1.12,0,rock(156,162)+G(74,48,.98,0,sunman())));
r+=L(276,630,72,250,dombra(),{s:'transform:rotate(-13deg)',k:L(18,-34,36,44,P('M18 44C6 34 2 20 4 6C12 14 17 28 18 44C30 34 34 20 32 6C24 14 19 28 18 44Z','b1')+P('M18 44C11 28 12 12 18 0C24 12 25 28 18 44Z','b2'),{c:'s10-w',s:T(6,2)})});
r+=Q(P('M0 350C120 330 240 346 360 330'+E,'g2')+F(362,378,1.1,-6)+F(110,378,1.2,-4));
[[116,112,1.15,'t2',-8,7.2,2,.88],[72,72,1,'t1',-7,6.4,4],[340,128,1.2,'t1',-4,7.8,1]].forEach(function(t){r+=tu(898,t)});
r+=Q(F(104,384,.95,14,1)+F(58,384,.9,-8)+F(352,384,.9,10,1)+B(200,382,1.1)+B(256,382,.8)+B(20,382,.9)+P('M0 370C120 364 240 370 360 362'+E,'g3'));
for(i=0;i<2;i++)r+=L(110,640,240,110,pt(240,110,4,15+i*9,1.1),{c:'s10-q',s:T([18,23][i],[6,15][i])});
return r}}})();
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
