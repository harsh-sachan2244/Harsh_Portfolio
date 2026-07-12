let hamburger = document.getElementById("hamburger");
let nav = document.querySelector(".nav2");
let cross = document.getElementById("cross");
let all = document.querySelectorAll(".list2 a");

hamburger.addEventListener("click",()=>{
    console.log("Hamburger clicked");
    nav.style.transform="translateX(0%)";
});
console.log(cross);
cross.addEventListener("click",()=>{
    console.log("Cross clicked");
    nav.style.transform="translateX(-100%)";
});
all.forEach((e)=>{
    e.addEventListener("click",()=>{nav.style.transform="translateX(-100%)"})
})