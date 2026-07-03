//=====================
// Background Slideshow
//=====================

const hero = document.querySelector(".hero");

const backgrounds = [

"images/sekolah1.jpg",

"images/sekolah2.jpg",

"images/sekolah3.jpg"

];

let current = 0;

setInterval(()=>{

current++;

if(current>=backgrounds.length){

current=0;

}

hero.style.backgroundImage="url('"+backgrounds[current]+"')";

},5000);


//=====================
// Navbar Scroll
//=====================

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>100){

navbar.style.background="#0D47A1";

navbar.style.padding="10px 0";

}

else{

navbar.style.background="rgba(0,0,0,.35)";

navbar.style.padding="15px 0";

}

});

//=====================
// Statistik Otomatis
//=====================

const api =
"https://script.google.com/macros/s/AKfycbyn2JUKGCI1hIeX5CxSTHNYHverOHVzWzLnWjCMwKyon-ncwv7MzuZwEqcNzToiE77-/exec";

fetch(api)
.then(res=>res.json())
.then(data=>{

document.getElementById("kuota").innerHTML=data.kuota;

document.getElementById("pendaftar").innerHTML=data.pendaftar;

document.getElementById("sisa").innerHTML=data.sisa;

});