let menu_barra = document.getElementById("abrir-menu");
let home = document.getElementById("home");

let b=document.body;

function controlar_menu(){
 if(home.style.display=="none"){
    home.style.display="block";
    menu_barra.style.display="none";
 }else{
       home.style.display="none";
       menu_barra.style.display="block";
 }
}