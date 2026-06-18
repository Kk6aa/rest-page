import dolma from './assets/dolma.jpg';
import burger from './assets/burger.jpg';
import hotDog from './assets/hotdog.jpg';
const content = document.getElementById("content")

const cuis = [
    {
        image: dolma,
        name: "dolma",
        desc: "Cuisine description: Dolma, a beloved Iraqi dish, features grape leaves and vegetables stuffed with spiced rice and meat, slow-cooked in a rich tomato sauce"
    },
    {
        image: burger,
        name: "Burger",
        desc: "Cuisine description: Burger, a beloved global dish, features meat and buns stuffed with cheese"
    },
    {
        image: hotDog,
        name: "hotDog",
        desc: "Cuisine description: Zinger is a crispy, golden fried chicken fillet served in a soft bun with fresh toppings and a burst of spicy flavor"
    }
]

export function menu(){

        const contentContainer = document.createElement("div");
        contentContainer.classList.add("contentcontainer");
        content.appendChild(contentContainer);

        const headerText = document.createElement("h1");
        headerText.textContent = "Our Menu";
        headerText.classList.add("headertext");
        contentContainer.appendChild(headerText);

        cuis.forEach((dish) => {

            const card = document.createElement("div");
            card.classList.add("card");

            const img = document.createElement("img");
            img.classList.add("cardimg");
            img.src = dish.image;
            card.appendChild(img);

            const title = document.createElement("h1");
            title.classList.add("cardtitle");
            title.textContent = dish.name;
            card.appendChild(title);

            const para = document.createElement("p");
            para.classList.add("cardpara");
            para.textContent = dish.desc;
            card.appendChild(para);

            contentContainer.appendChild(card);
        })

}
