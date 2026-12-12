var MENU={espresso:{name:'Espresso',price:40,water:50,milk:0,coffee:18,desc:'Strong and straight, 50ml water'},
latte:{name:'Latte',price:80,water:80,milk:150,coffee:18,desc:'Smooth and milky, 150ml milk'},
cappuccino:{name:'Cappuccino',price:70,water:60,milk:100,coffee:18,desc:'Frothy classic, 100ml milk'}};
var CAP={water:1000,milk:800,coffee:300};
var state;try{state=JSON.parse(localStorage.getItem('coffee_machine_v1'))||null}catch(e){state=null}
if(!state||typeof state.water!=='number')state={water:600,milk:400,coffee:150,money:0,served:0};
var inserted=0;
function save(){localStorage.setItem('coffee_machine_v1',JSON.stringify(state))}
function say(t){document.getElementById('display').textContent=t}
function render(){
document.getElementById('inserted').textContent='₹'+inserted;
document.getElementById('money').textContent='₹'+state.money;
document.getElementById('served').textContent=state.served;
var labels={water:'Water (ml)',milk:'Milk (ml)',coffee:'Coffee (g)'};
document.getElementById('meters').innerHTML=Object.keys(CAP).map(function(k){
var pct=Math.round(state[k]/CAP[k]*100);
return '<div class="meter"><span><b>'+labels[k]+'</b><span>'+state[k]+' / '+CAP[k]+'</span></span><div class="bar"><i style="width:'+pct+'%;background:'+(pct<20?'#c7512f':'#d99a4e')+'"></i></div></div>'}).join('');}
var menuEl=document.getElementById('menu');
Object.keys(MENU).forEach(function(key){var d=MENU[key];var div=document.createElement('div');div.className='drink';
div.innerHTML='<b>'+d.name+'</b><p>'+d.desc+'<br>Water '+d.water+'ml · Milk '+d.milk+'ml · Coffee '+d.coffee+'g</p><p><b>₹'+d.price+'</b></p>';
var b=document.createElement('button');b.textContent='Brew '+d.name;b.onclick=function(){brew(key)};div.appendChild(b);menuEl.appendChild(div);});
[5,10,20,50].forEach(function(v){var b=document.createElement('button');b.className='coin';b.textContent='₹'+v;
b.onclick=function(){inserted+=v;render();say('Inserted ₹'+v+'. Total inserted: ₹'+inserted+'.')};
document.getElementById('coins').appendChild(b);});
function brew(key){var d=MENU[key];
var missing=[];['water','milk','coffee'].forEach(function(k){if(state[k]<d[k])missing.push(k)});
if(missing.length){say('Sorry, not enough '+missing.join(', ')+' for '+d.name+'. Please refill. Coins kept: ₹'+inserted+'.');return;}
if(inserted<d.price){say(d.name+' costs ₹'+d.price+'. You inserted ₹'+inserted+'. Please add ₹'+(d.price-inserted)+' more.');return;}
var change=inserted-d.price;
state.water-=d.water;state.milk-=d.milk;state.coffee-=d.coffee;state.money+=d.price;state.served++;inserted=0;save();render();
say('Brewing '+d.name+'... Done. Enjoy your '+d.name+'.'+(change>0?' Change returned: ₹'+change+'.':''));}
document.getElementById('refundBtn').onclick=function(){say(inserted>0?'Refunded ₹'+inserted+'.':'No coins to refund.');inserted=0;render();};
document.getElementById('reportBtn').onclick=function(){say('REPORT\nWater: '+state.water+'ml\nMilk: '+state.milk+'ml\nCoffee: '+state.coffee+'g\nMoney earned: ₹'+state.money+'\nDrinks served: '+state.served);};
document.getElementById('refillBtn').onclick=function(){state.water=CAP.water;state.milk=CAP.milk;state.coffee=CAP.coffee;save();render();say('Resources refilled to full.');};
render();
