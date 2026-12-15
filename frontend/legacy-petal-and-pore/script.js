var tones=[["Navy","#14213d"],["Slate","#4b5568"],["Steel","#8d95a3"],["Charcoal","#2a2d35"],["Black","#0b0d12"]];
var products=[
["Dew Drop Serum","Skincare","Hydrating serum for dry or dull skin.",24,"#8d95a3","serum"],
["Daily Cloud Cleanser","Skincare","Gentle gel wash for every skin type.",16,"#eceef2","cleanser"],
["Barrier Cream","Skincare","Rich night cream that calms redness.",28,"#4b5568","cream"],
["Clear Day SPF 30","Skincare","Light sunscreen with no white cast.",22,"#ffffff","spf"],
["Velvet Lip Tint","Makeup","Soft-matte colour that lasts all day.",14,"#14213d","lip"],
["Glow Cheek Balm","Makeup","Creamy blush you can blend with fingers.",18,"#b0b6c2","blush"],
["Lash Lift Mascara","Makeup","Lengthens without clumping or flaking.",15,"#0b0d12","mascara"],
["Skin Veil Foundation","Makeup","Light coverage in 18 shades.",26,"#d5d9e0","foundation"],
["Oat Body Butter","Body","Whipped butter with a light vanilla scent.",20,"#8d95a3","butter"],
["Rose Hand Cream","Body","Fast-absorbing cream for dry hands.",11,"#4b5568","hand"],
["Salt Body Scrub","Body","Smooths rough skin in one wash.",19,"#eceef2","scrub"],
["Night Shower Oil","Body","Cleansing oil that turns milky with water.",17,"#14213d","oil"]];
var count=0,cat="All";
function $(id){return document.getElementById(id)}
function pickTone(i,btn){
  document.documentElement.style.setProperty("--tone",tones[i][1]);
  $("toneName").textContent=tones[i][0];
  [].forEach.call($("swatches").children,function(b){b.setAttribute("aria-pressed",b===btn)});
}
tones.forEach(function(t,i){
  var b=document.createElement("button");b.className="sw";b.style.background=t[1];
  b.setAttribute("aria-label",t[0]);b.setAttribute("aria-pressed",i===0);
  b.onclick=function(){pickTone(i,b)};$("swatches").appendChild(b);
});
function renderFilters(){
  $("filters").innerHTML="";
  ["All","Skincare","Makeup","Body"].forEach(function(c){
    var b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",c===cat);
    b.onclick=function(){cat=c;renderFilters();renderGrid()};$("filters").appendChild(b);
  });
}
function renderGrid(){
  $("grid").innerHTML="";
  products.filter(function(p){return cat==="All"||p[1]===cat}).forEach(function(p){
    var d=document.createElement("div");d.className="card";
    d.innerHTML='<div class="thumb" style="background:'+p[4]+'"><div class="pack pack-'+p[5]+'" aria-hidden="true"><i></i><b></b></div></div><span class="category">'+p[1]+'</span><h3>'+p[0]+'</h3><p>'+p[2]+'</p><div class="row"><b>$'+p[3]+'</b><button class="add">Add to bag</button></div>';
    var btn=d.querySelector(".add");
    btn.onclick=function(){count++;$("bag").textContent="Bag ("+count+")";btn.textContent="Added";setTimeout(function(){btn.textContent="Add to bag"},1200)};
    $("grid").appendChild(d);
  });
}
$("signup").onsubmit=function(e){e.preventDefault();$("msg").textContent="Thanks. We’ll send offers to "+$("email").value+".";$("signup").reset()};
renderFilters();renderGrid();
