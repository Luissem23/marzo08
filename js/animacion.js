function sorpresa(){

document.getElementById("mensajeFinal").style.display="block";

/* corazones */

for(let i=0;i<40;i++){

let corazon=document.createElement("div");

corazon.innerHTML="💜";
corazon.className="corazon";

corazon.style.left=Math.random()*100+"vw";
corazon.style.fontSize=Math.random()*30+20+"px";
corazon.style.animationDuration=Math.random()*3+3+"s";

document.body.appendChild(corazon);

}

/* estrellas */

for(let i=0;i<60;i++){

let estrella=document.createElement("div");

estrella.innerHTML="⭐";
estrella.className="estrella";

estrella.style.left=Math.random()*100+"vw";
estrella.style.top=Math.random()*100+"vh";
estrella.style.fontSize=Math.random()*20+10+"px";
estrella.style.animationDuration=Math.random()*3+2+"s";

document.body.appendChild(estrella);

}

/* palabras que salen desde el fondo */

/* palabras que aparecen todo el tiempo */

let palabras = [
"Preciosa",
"Franci❤️",
"Bonita",
"Hermosa",
"Encantadora",
"Perfecta",
"Especial",
"Admirable",
"Maravillosa",
"Inteligente",
"Bella",
"Increible"
];

function crearPalabra(){

let palabra = document.createElement("div");

palabra.innerHTML = palabras[Math.floor(Math.random()*palabras.length)];

palabra.className = "palabra";

palabra.style.left = Math.random()*100 + "vw";
palabra.style.top = Math.random()*100 + "vh";

document.body.appendChild(palabra);

/* eliminar después de la animación */

setTimeout(()=>{
palabra.remove();
},4000);

}

/* generar palabras continuamente */

setInterval(crearPalabra,90);
}
