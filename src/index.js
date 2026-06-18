import { pageLoad } from "./pageload";
import { aboutUS } from "./about";
import { menu } from "./menu";

const  homeBtn = document.querySelector(".home-btn");
const aboutBtn = document.querySelector(".about-btn");
const menuBtn = document.querySelector(".menu-btn");

pageLoad()



homeBtn.addEventListener("click", () => {
    pageLoad();
})

aboutBtn.addEventListener("click", () => {
    aboutUS();
})

menuBtn.addEventListener("click", () => {
    menu();
})