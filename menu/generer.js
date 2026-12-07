// Usage : node generer.js   (lit semaine.json, produit instagram.png, carte.html, carte.pdf)
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const d=JSON.parse(fs.readFileSync(path.join(__dirname,'semaine.json'),'utf8'));
const jours=d.jours.map(j=>j.ferme
 ?`<div class="day off"><div class="dn">${j.jour}<span>${j.date}</span></div><div class="dish">${j.ferme}</div><div></div></div>`
 :`<div class="day"><div class="dn">${j.jour}<span>${j.date}</span></div><div class="dish">${j.plat}${j.accompagnement?`<em>${j.accompagnement}</em>`:''}</div><div class="price">${j.prix||''}</div></div>`).join('\n');
const body=`<div class="frame"></div><div class="card">
<div class="logo"><img src="logo.png" alt="La Brasserie Estavayer-le-Lac"></div>
<h1>${d.titre}</h1><div class="dates">${d.dates}</div>
<div class="orn">✦</div>
${jours}
<div class="specials">
<div class="box"><h2>Hit de la semaine</h2><p>${d.hit.texte}</p><span class="price">${d.hit.prix}</span></div>
<div class="box"><h2>Assiette gourmande</h2><p>${d.dessert.texte}</p><span class="price">${d.dessert.prix}</span></div>
</div>
<div class="foot">Prix en CHF, TVA 8.1% incluse</div></div>`;
const head='<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+d.titre+' – La Brasserie</title><link rel="stylesheet" href="pro.css">';
fs.writeFileSync(path.join(__dirname,'insta.html'),head+'<style>html,body{width:1080px;height:1350px;margin:0}</style></head><body>'+body+'</body></html>');
fs.writeFileSync(path.join(__dirname,'carte.html'),head+'<style>html,body{margin:0}body{display:flex;justify-content:center}.wrap{width:1080px;max-width:100%;height:1350px;overflow:hidden;position:relative;display:flex;flex-direction:column}@page{size:1080px 1350px;margin:0}</style></head><body><div class="wrap">'+body+'</div></body></html>');
(async()=>{const b=await chromium.launch();
let p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
await p.goto('file://'+path.join(__dirname,'insta.html'));await p.screenshot({path:path.join(__dirname,'instagram.png')});
p=await b.newPage();await p.goto('file://'+path.join(__dirname,'carte.html'));
await p.pdf({path:path.join(__dirname,'carte.pdf'),width:'1080px',height:'1350px',printBackground:true});await b.close();console.log('ok')})();
