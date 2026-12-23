function $(i){return document.getElementById(i)}
function grid(n){var t=$('g'),s=Math.floor(Math.min(window.innerWidth-12,window.innerHeight-$('top').offsetHeight-$('bot').offsetHeight-20)/n),h='',r,c;
for(r=0;r<n;r++){h+='<tr>';for(c=0;c<n;c++)h+='<td id="c'+(r*n+c)+'" style="width:'+s+'px;height:'+s+'px;font-size:'+Math.floor(s*.55)+'px" onclick="tap('+(r*n+c)+')"></td>';h+='</tr>'}
t.innerHTML=h;t.style.width=s*n+'px';return s}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
