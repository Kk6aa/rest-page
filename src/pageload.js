import heroImg from './assets/heroRest.jpg'
const content = document.getElementById("content")

 export function pageLoad() {
    document.addEventListener("DOMContentLoaded", () => {

        const img = document.createElement("img");
        img.src = heroImg;
        img.classList.add("heroimg")
        content.appendChild(img);

        const headertext = document.createElement("h1");
        headertext.textContent = "Ahmed's Restuarant";
        headertext.classList.add("headertext");
        content.appendChild(headertext)

        const para = document.createElement("p")
        para.textContent = "The Best Food You Will Ever Taste!";
        para.classList.add("para");
        content.appendChild(para);
    })
}