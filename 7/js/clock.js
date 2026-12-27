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
/* 7: iron and bronze, the time of the batyrs. Emblem: a batyr's helmet with nose guard and mail */
TS.look=(function(){var M=TS.mat,c=M.c,p=M.p;
function sword(l,w,m){return '<path d="M-'+w*.6+' 9V0L-'+w+' -'+l*.82+' 0 -'+l+' '+w+' -'+l*.82+' '+w*.6+' 0V9Z" fill="#eef2ec"'+(m?' stroke="#eef2ec" stroke-width="1.700"':'')+'/>'}
return {n:7,defs:M.g('k1','#4c6256','#2c3d33')+M.g('k2','#d9a559','#9a6424'),
mark:'<path fill="currentColor" d="M16 1.500L17.300 6.600C22.300 8.200 25 12.300 25.300 17.600H6.700C7 12.300 9.700 8.200 14.700 6.600ZM5.500 19H26.500V22.200H18V27.500L16 29.300 14 27.500V22.200H5.500ZM7 23.700H12.200V30L9.600 28.800 7 29.800ZM25 23.700H19.800V30L22.400 28.800 25 29.800Z"/><path fill="none" stroke="var(--deep)" stroke-width="1.200" d="M16 8V17.600M11.300 17.600C11.300 13.200 12.500 10.200 14.400 8M20.700 17.600C20.700 13.200 19.500 10.200 17.600 8"/>',
art:p('M30 4H110L118 12V97H22V12Z','#22312a')+p('M30 3H110L118 11V94.500H22V11Z','url(#k1)')+p('M23 11.500L30.500 4H109.500L117 11.500',0,'#8fa799',1.200)+p('M34 16.500H88M34 24H70',0,'#d9a559',2.600)+[34,48.500,63,77.500].map(function(y,i){return '<rect x="32" y="'+y+'" width="76" height="10.500" rx="1" '+(i===1?'fill="#3c8a4c"':'fill="#15201a"')+'/>'}).join('')+p('M95.500 53.700l2.800 2.800 5-5.600',0,'#fff',2.200,' stroke-linecap="round" stroke-linejoin="round"'),
clock:{
body:'<ellipse cx="120" cy="152.500" rx="106" ry="3" fill="#12301f" opacity=".2"/><g class="cc-btn l">'+p('M57 24V12L60 9H78L81 12V24Z','url(#k2)')+'</g><g class="cc-btn r">'+p('M159 24V12L162 9H180L183 12V24Z','url(#k2)')+'</g>'+
p('M32 21H208L225 38V144H15V38Z','url(#k1)')+p('M16 38.500L32.400 22H207.600L224 38.500',0,'#8fa799',1.500,' opacity=".8"')+p('M10 142H230V151H10Z','#22312a')+p('M10 142.600H230',0,'#6d8577',1.200),
mini:p('M20 9H84L100 25V110H4V25Z','url(#k1)'),
face:function(x,y,r,k,m){return c(x,y,r+5*k,'url(#k2)')+c(x,y,r+.5,'#15201a')+M.ticks(x,y,r-(m?3:2.600),m,{l:m?7:5,w:2.200,c:'#e3b56f'},{l:2.200,w:.8,c:'#7f9387'})+(m?'':M.num(x,y,r-14,'#efe3cb','font-family="Onest,sans-serif" font-weight="700" font-size="11"',[12,0,0,3,0,0,6,0,0,9]))},
hands:function(m){return [sword(20,2.700,m),sword(32,1.900,m)]},pin:function(x,y,k){return c(x,y,2.900*k,'#d9a559')},flag:['#d9553b','#efb7a8']}};
})();
TS.look.ui={"topics":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M512-250q50-25 98-37.5T712-300q38 0 78.5 6t69.5 16v-429q-34-17-72-25t-76-8q-54 0-104.5 16.5T512-677v427Zm-30 90q-51-38-111-58.5T248-239q-52 0-112.5 20.5T40-176v-572q42-24 98-38t110-14q63 0 122.5 17T482-731q51-35 109.5-52T712-800q54 0 110 14.5t98 37.5v572q-34-23-95-43t-113-20q-63 0-121 21t-109 58Zm78-414v-48q33-14 67.5-21t72.5-7q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-610q-38 0-73 9.5T560-574Zm0 220v-49q33-14 67.5-20.5T700-430q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-390q-38 0-73 9t-67 27Zm0-110v-48q33-14 67.5-21t72.5-7q26 0 51 4t49 10v44q-24-9-48.5-13.5T700-500q-38 0-73 9.5T560-464Z\"/></g>","mock":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M360-860v-60h240v60H360Zm90 447h60v-230h-60v230ZM340.5-109.5Q275-138 226-187t-77.5-114.5Q120-367 120-441t28.5-139.5Q177-646 226-695t114.5-77.5Q406-801 480-801q67 0 125.5 22T710-717l51-51 43 43-51 51q36 40 61.5 97T840-441q0 74-28.5 139.5T734-187q-49 49-114.5 77.5T480-81q-74 0-139.5-28.5Z\"/></g>","terms":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM160-80v-800h421l219 219v581H160Zm391-554h189L551-820v186Z\"/></g>","me":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M372-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM160-160v-94q0-38 19-65t49-41q67-30 128.5-45T480-420q62 0 123 15.5T731-360q31 14 50 41t19 65v94H160Z\"/></g>","out":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M120-120v-720h359v60H180v600h299v60H120Zm546-185-43-43 102-102H360v-60h363L621-612l43-43 176 176-174 174Z\"/></g>","cloud":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"m412-279 230-230-40-40-189 189-100-100-41 41 140 140ZM251-160q-88 0-149.5-61.5T40-371q0-78 50-137t127-71q20-97 94-158.5T482-799q112 0 189 81.5T748-522v24q72-2 122 46.5T920-329q0 69-50 119t-119 50H251Z\"/></g>","find":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M796-121 533-384q-30 26-70 40.5T378-329q-108 0-183-75t-75-181q0-106 75-181t182-75q106 0 180.5 75T632-585q0 43-14 83t-42 75l264 262-44 44ZM377-389q81 0 138-57.5T572-585q0-81-57-138.5T377-781q-82 0-139.5 57.5T180-585q0 81 57.5 138.5T377-389Z\"/></g>","play":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M320-203v-560l440 280-440 280Z\"/></g>","list":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M222-214 80-356l42-42 100 99 179-179 42 43-221 221Zm0-320L80-676l42-42 100 99 179-179 42 43-221 221Zm298 244v-60h360v60H520Zm0-320v-60h360v60H520Z\"/></g>","x":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z\"/></g>","left":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M561-240 320-481l241-241 43 43-198 198 198 198-43 43Z\"/></g>","right":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M530-481 332-679l43-43 241 241-241 241-43-43 198-198Z\"/></g>","repeat":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M339.5-108Q274-136 225-185t-77-114.5Q120-365 120-440h60q0 125 87.5 212.5T480-140q125 0 212.5-87.5T780-440q0-125-85-212.5T485-740h-23l73 73-41 42-147-147 147-147 41 41-78 78h23q75 0 140.5 28T735-695q49 49 77 114.5T840-440q0 75-28 140.5T735-185q-49 49-114.5 77T480-80q-75 0-140.5-28Z\"/></g>","grid":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M120-510v-330h330v330H120Zm0 390v-330h330v330H120Zm390-390v-330h330v330H510Zm0 390v-330h330v330H510Z\"/></g>","flag":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M200-120v-680h343l19 86h238v370H544l-19-85H260v309h-60Z\"/></g>","blank":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z\"/></g>","trash":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M367-266h60v-399h-60v399Zm166 0h60v-399h-60v399ZM201-120v-630h-41v-60h188v-30h264v30h188v60h-41v630H201Z\"/></g>","check":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"m421-298 283-283-46-45-237 237-120-120-45 45 165 166Zm59 218q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Z\"/></g>","paper":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M277-279h275v-60H277v60Zm0-171h406v-60H277v60Zm0-171h406v-60H277v60ZM120-120v-720h720v720H120Z\"/></g>","home":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M160-120v-480l320-240 320 240v480H560v-280H400v280H160Z\"/></g>","clock":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"m627-287 45-45-159-160v-201h-60v225l174 181ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-82 31.5-155t86-127.5Q252-817 325-848.5T480-880q82 0 155 31.5t127.5 86Q817-708 848.5-635T880-480q0 82-31.5 155t-86 127.5Q708-143 635-111.5T480-80Z\"/></g>","shuffle":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M576-160v-60h120L522-393l42-43 176 174v-121h60v223H576Zm-374 0-42-43 538-537H576v-60h224v223h-60v-120L202-160Zm193-363L160-757l43-43 235 234-43 43Z\"/></g>","bulb":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M422.5-103.5Q399-127 399-161h162q0 34-23.5 57.5T480-80q-34 0-57.5-23.5ZM318-223v-60h324v60H318Zm5-121q-66-43-104.5-107.5T180-597q0-122 89-211t211-89q122 0 211 89t89 211q0 81-38 145.5T637-344H323Z\"/></g>","compare":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"m317-160-42-42 121-121H80v-60h316L275-504l42-42 193 193-193 193Zm326-254L450-607l193-193 42 42-121 121h316v60H564l121 121-42 42Z\"/></g>","go":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M686-450H160v-60h526L438-758l42-42 320 320-320 320-42-42 248-248Z\"/></g>","plus":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z\"/></g>","chart":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M660-160v-280h140v280H660Zm-250 0v-640h140v640H410Zm-250 0v-440h140v440H160Z\"/></g>","star":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"m233-120 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Z\"/></g>","people":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M0-240v-53q0-38.57 41.5-62.78Q83-380 150.38-380q12.16 0 23.39.5t22.23 2.15q-8 17.35-12 35.17-4 17.81-4 37.18v65H0Zm240 0v-65q0-32 17.5-58.5T307-410q32-20 76.5-30t96.5-10q53 0 97.5 10t76.5 30q32 20 49 46.5t17 58.5v65H240Zm540 0v-65q0-19.86-3.5-37.43T765-377.27q11-1.73 22.17-2.23 11.17-.5 22.83-.5 67.5 0 108.75 23.77T960-293v53H780ZM149.57-410q-28.57 0-49.07-20.56Q80-451.13 80-480q0-29 20.56-49.5Q121.13-550 150-550q29 0 49.5 20.5t20.5 49.93q0 28.57-20.5 49.07T149.57-410Zm660 0q-28.57 0-49.07-20.56Q740-451.13 740-480q0-29 20.56-49.5Q781.13-550 810-550q29 0 49.5 20.5t20.5 49.93q0 28.57-20.5 49.07T809.57-410ZM480-480q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T600-600q0 50-34.5 85T480-480Z\"/></g>","factory":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M80-80v-481l280-119v80l200-81v121h320v480H80Zm370-160h60v-160h-60v160Zm-160 0h60v-160h-60v160Zm320 0h60v-160h-60v160Zm265-360H705l35-280h100l35 280Z\"/></g>","wheat":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M80-160v-60h240q-20-91-87.5-159.5T80-470q20-5 39.5-7.5T160-480q134 0 227 93t93 227H80Zm460 0q0-42-8-73.5T512-296q40-88 120-136t168-48q21 0 40.5 2.5T880-470q-85 22-154 91.5T640-220h240v60H540Zm-58-193q-9-76 13-142t64.5-115Q602-659 662-688t127-31q-56 35-105.5 95.5T621-494q-44 21-80 58.5T482-353Zm-61-76q-16-15-35-30t-32-23q3-12 4.5-26.5T360-532q0-76-24-144t-68-124q70 28 124 88.5T468-573q-18 32-30.5 69.5T421-429Z\"/></g>","pause":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M525-200v-560h235v560H525Zm-325 0v-560h235v560H200Zm385-60h115v-440H585v440Zm-325 0h115v-440H260v440Zm0-440v440-440Zm325 0v440-440Z\"/></g>","mega":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M730-450v-60h150v60H730Zm50 290-121-90 36-48 121 90-36 48Zm-82-503-36-48 118-89 36 48-118 89ZM210-200v-160H80v-240h240l200-120v480L320-360h-50v160h-60Zm350-146v-268q27 24 43.5 58.5T620-480q0 41-16.5 75.5T560-346Z\"/></g>","shield":"<g fill=\"currentColor\" stroke=\"none\" transform=\"translate(12 12) scale(0.026) translate(-480 480)\"><path d=\"M480-81q-140-35-230-162.5T160-523v-238l320-120 320 120v238q0 152-90 279.5T480-81Z\"/></g>"};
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

/* class 7: a morning aul on the steppe, 18th century. Yurts, horses, horsetail standards, feather grass */
TS.scene=(function(){
var V=function(n){return 'var(--s7-'+n+')'};
function P(d,f,x){return '<path d="'+d+'" fill="'+(f?V(f):'none')+'"'+(x||'')+'/>'}
function ln(d,c,w,x){return P(d,'',' stroke="'+V(c)+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(x||''))}
function rn(i){var s=Math.sin(i*127.1+3.7)*4375.5;return s-Math.floor(s)}
function dl(n){return 'animation-delay:-'+n+'s'}

/* mountains: one ridge; every peak has its shaded side and a cap of snow */
function ridge(p,base,pk,a,b,sn){
  var i,o='M0 '+base,h='',q,v,dx,dy;
  for(i=0;i<p.length;i++)o+='L'+p[i][0]+' '+p[i][1];
  h=P(o+'L'+p[p.length-1][0]+' '+base+'Z',a);
  pk.forEach(function(i){q=p[i];v=p[i+1];dx=v[0]-q[0];dy=v[1]-q[1];
    h+=P('M'+q+'L'+v+'L'+[v[0]+dx*.2,base]+'H'+(q[0]+dx*.3)+'L'+[q[0]+dx*.52,q[1]+dy*1.3+20]+'L'+[q[0]+dx*.18,q[1]+dy*.85]+'L'+[q[0]+dx*.26,q[1]+dy*.4]+'Z',b);
    var l=p[i-1],lx=l[0]-q[0],ly=l[1]-q[1];
    h+=P('M'+q+'L'+[q[0]+dx*.42,q[1]+dy*.42]+'L'+[q[0]+dx*.24,q[1]+dy*.4]+'L'+[q[0]+dx*.16,q[1]+dy*.62]+'L'+[q[0]+lx*.06,q[1]+dy*.36]+'L'+[q[0]+lx*.2,q[1]+ly*.56]+'L'+[q[0]+lx*.4,q[1]+ly*.4]+'Z',sn)});
  return h}

/* a yurt, 220 x 140: wall of lattice under felt, bent roof poles, ring on top, a carved door */
function yurt(open){
  var h='',i,x;
  h+=P('M12 82L14 130Q110 140 206 130L208 82Z','y1')+P('M150 84L148 135Q184 134 206 130L208 82Z','y2');
  /* lower felt turned up on the right: the lattice shows */
  if(open){h+=P('M154 106L153 134Q184 133 206 129L207 104Z','y4');for(i=0;i<7;i++){x=153+i*6;h+=ln('M'+[x,107]+'l'+[Math.min(12,206-x),24]+'M'+[x+11,106]+'l-11 25','y3',1.3)}
    h+=P('M152 102Q182 104 208 99V106Q182 111 152 109Z','y1')}
  h+=ln('M13 98Q110 106 207 98M14 114Q'+(open?'80 121 152 120':'110 122 206 114'),'y3',1.6);
  /* roof */
  h+=P('M5 82C16 60 44 42 84 32H136C176 42 204 60 215 82Q110 94 5 82Z','y1')+P('M124 32H136C176 42 204 60 215 82Q186 87 156 88C156 66 146 46 124 32Z','y2');
  h+=ln('M92 33C62 48 46 64 40 85M128 33C158 48 174 64 180 85','y3',1.2);
  /* bands: ropes over the roof and the woven belt under it */
  h+=ln('M98 33C84 50 77 68 75 87M122 33C136 50 143 68 145 87','b1',4.5)+P('M6 80Q110 92 214 80L215 87Q110 99 5 87Z','b1');
  for(i=0;i<21;i++){x=12+i*9.8;var y=83.4+6*(1-Math.pow((x-110)/104,2));h+=P('M'+[x-3,y]+'l3-2.600 3 2.600-3 2.600Z','b2')}
  /* ring */
  h+=P('M85 27C94 12 126 12 135 27Z','y4')+ln('M85 27C94 12 126 12 135 27M98 28Q104 18 110 16Q116 18 122 28M91 20Q110 25 129 20','b3',1.8)+P('M81 26H139L137 34Q110 37 83 34Z','b3')+P('M108 14C122 14 131 19 136 27L146 37 118 36Z','y2');
  /* door */
  h+=P('M91 90H129V136H91Z','b3')+P('M95 95H125V136H95Z','dr')+P('M95 95H105L103 137H95Z','b1')+ln('M99 101v10M99 117v13','b2',1.4);
  h+=P('M88 84Q110 88 132 84V92Q110 96 88 92Z','y1')+ln('M89 91Q110 95 131 91','y3',1.3);
  return h}
function G(x,y,s,h,o){return '<g transform="translate('+x+' '+y+') scale('+s+')"'+(o?' style="'+o+'"':'')+'>'+h+'</g>'}
var far='--s7-y1:'+V('z1')+';--s7-y2:'+V('z2'),L_;
function Y(x,y,s,o,f){return G(x,y,s,'<g transform="translate(-110 -134)">'+P('M-4 131Q110 122 236 130Q250 140 200 142H20Q-10 140-4 131Z','sd')+yurt(o)+'</g>',f?far:'')}

/* a horse 160 x 104, looks right; neck and tail are pieces of their own (o.still: all in one) */
function horse(x,y,s,c,o){
  o=o||{};var t,n,b='<ellipse cx="68" cy="102" rx="52" ry="4.500" fill="'+V('sd')+'"/>'
   +P('M46 58C44 70 50 74 51 80L49 94 53 101H45L43 94 44 82 34 66ZM88 60C90 70 86 74 86 82L84 95 88 101H79L79 94 79 82 78 62Z',c+'d')
   +P('M27 38C31 30 44 27 54 30C64 34 78 35 88 31C95 28 104 30 109 37C115 46 112 57 104 63L101 67 101 80 101 94 106 101H96L95 94 93.500 81 89 66C78 70 64 69 54 64C50 69 44 71 40 76L39 84 41 94 46 101H36L34 94 32 78C31 70 25 62 24 52C23 46 24 42 27 38Z',c)
   +P('M54 64C64 69 78 70 89 66L104 63C108 60 110 57 111 53C98 60 78 62 60 57C48 54 38 60 40 76C44 71 50 69 54 64Z',c+'d')
   +P('M36 101l-1-4 8-1 3 5ZM96 101l-1-4 8-1 3 5Z',c+'m')+(o.x||'');
  t=P('M21 1C12 2 7 12 7 26C7 38 3 46 5 57C10 54 16 50 18 40C20 28 19 16 23 8Z',c+'m');
  n=o.up?P('M88 44C94 28 107 14 117 3L121-9 125-2 130-10 133-2C139 3 146 11 152 18C155 23 153 29 148 29C143 29 141 26 138 23C134 21 130 21 126 19C124 29 122 38 118 48C114 58 104 60 98 56Z',c)+P('M90 40C92 24 104 10 118-1C124-4 130-4 133 1C129 3 125 4 122 8C119 16 114 22 111 30C107 29 105 33 102 40C98 37 94 41 90 40Z',c+'m')+'<circle cx="134" cy="7" r="1.700" fill="'+V(c+'m')+'"/>'+(o.h||'')
   :P('M88 34C102 27 118 37 129 50L133 42 138 53C141 60 144 71 147.500 84C149.500 91 148 97 144 97.500C140 98 138 94.500 137 91C135 87 131 83 127 80C120 79 117 73 118 66C115 66 110 64 106 61C97 62 90 48 88 34Z',c)+P('M118 66C119 60 122 56 126 54C122 61 122 70 127 81C120 79 117 73 118 66Z',c+'d')+P('M90 33C104 25 120 34 131 49C136 53 138 58 136 65C133 61 130 58 126 58C123 52 119 55 116 52C113 45 109 48 106 45C102 40 97 42 90 33Z',c+'m')+'<circle cx="138" cy="69" r="1.700" fill="'+V(c+'m')+'"/>';
  if(o.still)return '<g transform="translate('+x+' '+y+') scale('+(o.flip?-s:s)+' '+s+') translate(-70 -101)">'+b+n+'<g transform="translate(8 36)">'+t+'</g></g>';
  return L_(x-70,y-101,160,104,b+(o.t?'':'<g transform="translate(8 36)">'+t+'</g>'),{s:'transform:scale('+(o.flip?'-':'')+s+','+s+');transform-origin:44% 97%',k:(o.t?L_(8,36,24,58,t,{c:'s7-tl',s:dl(o.d)}):'')
   +(o.up?L_(84,-16,74,82,'<g transform="translate(-84 16)">'+n+'</g>',{c:'s7-nu',s:dl(o.d)}):L_(84,20,76,84,'<g transform="translate(-84 -20)">'+n+'</g>',{c:'s7-nk',s:dl(o.d)}))})}

/* feather grass: dark blades, and long thin silver awns that all lean with the wind */
function kovyl(x,y,w,h,n,sd,t){
  var d='',e='',f='',i,b,l,a,tx,ty,q,r;
  for(i=0;i<n*1.6;i++){b=w*(.08+.6*rn(sd+i));l=h*(.25+.4*rn(sd+i*3.1));a=h*(rn(sd+i*5.3)*.6-.14);d+='M'+[b-2,h]+'Q'+[b,h-l*.6]+' '+[b+a,h-l]+'Q'+[b+a*.4,h-l*.5]+' '+[b+2.4,h]+'Z'}
  for(i=0;i<n;i++){b=w*(.06+.6*(i+rn(sd+i*2.3))/n);l=h*(.5+.36*rn(sd+i*1.7));a=h*(.08+.2*rn(sd+i*7.7));tx=b+a;ty=h-l;q=h*(.4+.22*rn(sd+i*4.9));r=h*(.1*rn(sd+i*6.1)-.1);
    e+='M'+[b,h]+'Q'+[b+a*.2,h-l*.6]+' '+[tx,ty];
    f+='M'+[tx-1.2,ty+3]+'C'+[tx+q*.12,ty-h*.1]+' '+[tx+q*.55,ty-h*.12]+' '+[tx+q,ty+r]+'C'+[tx+q*.55,ty-h*.082]+' '+[tx+q*.22,ty-h*.045]+' '+[tx+1,ty+3]+'Z'}
  return L_(x-w/2,y-h,w,h,P(d,'g1')+ln(e,'g2',1.2)+P(f,'g3'),{c:t?'s7-gr':'',s:'animation-duration:'+(6+t%3)+'s;'+dl(t)})}

/* a lance with a leaf-shaped iron head; the horsetail hangs from a ring under it */
function pole(x,y,len,lean){return '<g transform="translate('+x+' '+y+') rotate('+lean+') translate(-14 '+-len+')">'+P('M12.600 30H15.400L15.800 '+len+'H12.200Z','wd')+P('M14 0C19 9 19 15 15.500 23H12.500C9 15 9 9 14 0Z','ir')+P('M14 0C19 9 19 15 15.500 23H14Z','i2')+P('M11.500 22H16.500V32H11.500Z','b2')+'</g>'}
function tail(x,y,len,lean,t){var a=lean*Math.PI/180,r=len-30;return L_(x+Math.sin(a)*r-15,y-Math.cos(a)*r-1,30,92,P('M10 6C6 20 7 34 4 50C3 62 5 72 3 82L8 76 9 90 13 80 17 91 19 78 25 84C23 70 26 60 23 46C21 32 22 18 20 6Z','t1')+P('M15 6C18 24 15 44 17 91L19 78 25 84C23 70 26 60 23 46C21 32 22 18 20 6Z','td')+ln('M12 12C9 34 10 52 8 70M15 14C14 40 14 58 13 74','tl',1)+P('M8 1H22V9H8Z','b1')+P('M8 4H22V6.500H8Z','b2'),{c:'s7-tu',s:dl(t)})}
function flag(x,y){
  var a=P('M0 0H31V50H0Z','f1')+P('M0 0H31V5H0ZM0 45H31V50H0Z','f2'),m=a+ln('M15.500 25V38M15.500 25C15 12 3 13 5 21C6 26 12 24 10 20M15.500 25C16 12 28 13 26 21C25 26 19 24 21 20','f2',2.4);
  return L_(x,y,31,50,a,{c:'s7-fl',k:L_(30,0,31,50,m,{c:'s7-fl',s:dl(1.3),k:L_(30,0,46,50,P('M0 0H46L24 13 46 25 24 37 46 50H0Z','f1')+P('M0 0H46L38 5H0ZM0 45H38L46 50H0Z','f2'),{c:'s7-fl',s:dl(2.6)})})})}
function smoke(x,y,s,n){var h='',i;for(i=0;i<n;i++)h+=L_(x-20*s,y-90*s,60*s,90*s,'<g transform="scale('+s+')">'+P('M20 90C10 72 30 62 22 44C16 28 34 20 40 0C42 20 28 30 31 45C35 62 18 72 20 90Z','sm')+'</g>',{c:'s7-sm',s:dl(i*12/n+3)});return h}
function eagle(x,y,r,s){
  return L_(x-r,y-r,2*r,2*r,'',{s:'transform:scaleY(.18);transform-origin:50% 50%',k:L_(0,0,2*r,2*r,'',{c:'s7-e1',k:L_(2*r-50,r-20,100,40,'',{c:'s7-e2',k:L_(0,0,100,40,P('M50 7C52 4 55 6 54 10C64 8 74 3 86 5L98 11 90 11.500 99 17 89 16 96 22 86 19.500C76 21 66 22 57 22L60 34 50 31 40 34 43 22C34 22 24 21 14 19.500L4 22 11 16 1 17 10 11.500 2 11 14 5C26 3 36 8 46 10C45 6 48 4 50 7Z','ea'),{s:'transform:scale('+s+','+s/.18+');transform-origin:50% 50%'})})})})}
function cloud(x,y,w,t){return L_(x,y,w,24,P('M0 20C'+[w*.1,12]+' '+[w*.2,15]+' '+[w*.28,9]+'C'+[w*.36,0]+' '+[w*.52,1]+' '+[w*.6,8]+'C'+[w*.72,5]+' '+[w*.8,14]+' '+w+' 20Q'+[w*.5,25]+' 0 20Z','cl'),{c:'s7-cl',s:dl(t)})}
function stars(a){var d='',i;for(i=0;i<a[4];i++){var x=a[0]+rn(a[5]+i*1.9)*a[2],y=a[1]+rn(a[5]+i*4.3)*a[3],r=.8+rn(i+a[5])*1.1;d+='M'+[x-r,y]+'a'+[r,r,0,1,0,2*r,0]+'a'+[r,r,0,1,0,-2*r,0]+'Z'}return P(d,'st')}

return {
band:function(L){L_=L;var i,h='';
  h+=L(0,0,1600,360,stars([330,8,940,120,40,2])+stars([0,20,1600,110,36,9])+P('M1109 122A27 27 0 1 0 1127 160A24 24 0 0 1 1109 122Z','mn')+'<circle cx="394" cy="196" r="34" fill="'+V('su')+'"/>')
   +cloud(900,96,320,58);
  h+=L(0,0,1600,360,ridge([[0,214],[60,196],[104,206],[168,172],[214,194],[252,182],[312,206],[368,190],[420,206],[486,180],[540,200],[604,152],[668,186],[720,176],[786,204],[846,188],[905,200],[1012,146],[1078,184],[1120,174],[1196,206],[1262,180],[1310,198],[1372,162],[1440,194],[1500,180],[1560,200],[1600,192]],262,[1,3,5,7,9,11,13,15,17,19,21,23,25],'m1','m2','sn')
   +P('M0 232C90 212 160 226 250 222S430 206 540 220S760 240 880 222S1110 208 1220 224S1450 206 1600 222V300H0Z','h1')
   +P('M0 258C140 236 260 250 380 246S640 236 780 250S1040 256 1180 242S1440 240 1600 252V320H0Z','h2')
   +P('M560 253C640 250 700 257 780 256S920 262 1010 258L1180 252C1100 264 1000 268 900 266S680 262 560 253Z','rv')
   +Y(308,262,.24,0,1)+Y(1236,264,.34,0,1)+Y(176,272,.42,0,1)+Y(1500,264,.3,0,1)
   +[[1330,268,.26,'ba'],[1384,264,.23,'du'],[1440,274,.3,'ba'],[62,282,.36,'du'],[256,266,.25,'ba'],[112,266,.22,'ba']].map(function(a,i){return horse(a[0],a[1],a[2],a[3],{still:1,flip:i%2})}).join(''));
  h+=eagle(722,152,140,.62);
  h+=L(0,0,1600,360,P('M0 290C160 262 330 284 500 274S820 270 960 280S1260 264 1600 284V360H0Z','h3')+P('M0 290C160 262 330 284 500 274C420 296 200 288 0 308Z','l3')+P('M960 280C1260 262 1400 272 1600 284V292C1420 284 1200 286 960 280Z','l3'));
  h+=smoke(938,236,.55,2)+smoke(762,186,1,3);
  h+=L(0,0,1600,360,Y(936,298,.5)+Y(574,300,.62)+Y(760,316,1.04,1)+pole(458,338,196,0)+pole(412,335,178,1)+pole(366,333,166,3));
  h+=horse(1236,302,.6,'du',{d:7,flip:1})+horse(1052,328,1,'ba',{d:2,t:1})+horse(1376,326,.84,'gr',{d:11})+horse(946,332,.5,'du',{d:15,flip:1,up:1,t:1});
  h+=flag(460,166)+tail(366,333,166,3,1)+tail(412,335,178,1,4)+tail(458,338,196,0,6);
  h+=L(0,0,1600,360,P('M0 330C200 312 420 332 640 330S1100 346 1300 332S1520 326 1600 332V360H0Z','h4'));
  [[90,330,92,20],[330,200,60,12],[620,230,42,13],[890,210,40,12],[1290,200,46,12],[1510,320,92,20]].forEach(function(a,i){h+=kovyl(a[0],356,a[1],a[2],a[3],i*11+1,i==2||i==3?0:i*2.3+1)});
  h+=L(0,0,1600,360,P('M0 350C260 340 480 351 760 348S1300 354 1600 346V360H0Z','h5'));
  return h},
left:function(L){L_=L;var h='';
  h+=L(0,0,360,900,stars([0,330,300,220,26,5])+P('M0 640L46 604 82 622 132 582 176 612 214 598 262 626 312 606 360 624V760H0Z','m1')+P('M46 604L82 622 100 700H60L64 640 52 622ZM132 582L176 612 190 700H150L158 640 140 612ZM214 598L262 626 270 700H236L234 632ZM312 606L360 624V700H336L328 636Z','m2')+P('M132 582L150 594 142 596 138 606 128 594 118 594ZM46 604L58 610 48 616 34 614Z','sn')+P('M0 682C90 650 210 676 360 650V800H0Z','h1'));
  h+=smoke(246,638,.42,2);
  h+=L(0,0,360,900,Y(244,686,.38)+P('M0 716C120 676 240 712 360 690V900H0Z','h2')+P('M0 782C120 744 250 780 360 760V900H0Z','h3')+pole(60,838,380,-4)+pole(114,850,404,0)+pole(164,846,296,5)+'<g transform="translate(48 732) rotate(-7 64 64)">'+shield()+'</g>');
  h+=flag(116,470)+tail(60,838,380,-4,1)+tail(164,846,296,5,4)+tail(114,850,404,0,6);
  h+=L(0,0,360,900,P('M0 846C110 822 240 850 360 834V900H0Z','h4'));
  h+=kovyl(66,896,300,84,18,3,1)+kovyl(280,896,260,118,18,17,3)+L(0,0,360,900,P('M0 884C120 870 260 888 360 876V900H0Z','h6'));
  return L(0,0,360,900,'',{c:'s7-side',k:h})},
right:function(L){L_=L;var h='';
  h+=L(0,0,360,900,stars([60,330,300,200,24,8])+P('M297 496A24 24 0 1 0 313 530A21 21 0 0 1 297 496Z','mn')+P('M0 652C100 630 180 650 260 626S330 620 360 610V800H0Z','h1')+P('M0 700C120 664 220 690 360 660V900H0Z','h2'));
  h+=eagle(214,540,104,.7);
  h+=smoke(256,590,.8,3);
  h+=L(0,0,360,900,Y(254,704,.86,1)+P('M0 760C90 716 220 744 360 722V900H0Z','h3')+P('M138 772L144 768 148 772V852H138ZM334 764L340 760 344 764V846H334Z','wd')+ln('M144 780Q240 796 338 772','b2',2.4));
  h+=horse(222,850,1.2,'ba',{up:1,t:1,d:3,h:ln('M126 19L133 0M141 24L149 14M130 13L146 18','b2',1.7)+ln('M143 25C142 36 146 42 150 44','b2',1.5),x:P('M50 27C60 34 78 35 90 29L93 56C80 62 62 60 52 54Z','f1')+P('M53 50C64 56 80 57 92 51L93 56C80 62 62 60 52 54Z','f2')+P('M56 28C57 20 62 20 66 27C74 30 80 28 84 21C89 20 90 26 88 31C78 36 64 35 56 28Z','b3')+ln('M74 34L75 62','b2',2)+ln('M70 34L69 58M66 60Q69 54 72 60Z','b3',1.7)});
  h+=L(0,0,360,900,P('M0 856C120 834 250 860 360 842V900H0Z','h4'));
  h+=kovyl(340,896,220,72,14,5,2)+kovyl(120,896,260,108,18,37,6)+L(0,0,360,900,P('M0 878C120 888 260 872 360 882V900H0Z','h6'));
  return L(0,0,360,900,'',{c:'s7-side',k:h})}};
function shield(){var h='<circle cx="64" cy="64" r="62" fill="'+V('b1')+'"/><circle cx="64" cy="64" r="57" fill="'+V('br')+'"/><path d="M64 7A57 57 0 0 1 64 121A70 70 0 0 0 64 7Z" fill="'+V('bd')+'"/><circle cx="64" cy="64" r="38" fill="'+V('b1')+'"/><circle cx="64" cy="64" r="35" fill="'+V('br')+'"/><circle cx="64" cy="64" r="13" fill="'+V('b1')+'"/><circle cx="64" cy="64" r="10" fill="'+V('b2')+'"/>',i;
  for(i=0;i<4;i++)h+='<g transform="rotate('+i*90+' 64 64)">'+ln('M64 50V42M64 44C62 32 48 34 51 42C53 46 58 44 56 40M64 44C66 32 80 34 77 42C75 46 70 44 72 40','b1',2.6)+'<circle cx="64" cy="16.500" r="4" fill="'+V('b2')+'"/><circle cx="97.600" cy="30.400" r="4" fill="'+V('b2')+'"/></g>';return h}
})();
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
