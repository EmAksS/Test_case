const menuBtn = document.getElementById("menu_ham");
const menu = document.getElementsByTagName("header")[0];
const nav = document.getElementsByTagName("nav")[0];
const body = document.getElementsByTagName('body')[0];

menuBtn.addEventListener('click', function(){
    
    body.classList.toggle('lock');
    nav.classList.toggle('phone');
    menu.classList.toggle('fixed');
    
})