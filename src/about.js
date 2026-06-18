const content = document.getElementById("content")

export function aboutUS() {

        const div = document.createElement("div");
        div.classList.add("container");
        content.appendChild(div)

        const headerText = document.createElement("h1");
        headerText.textContent = "About the restuarant";
        headerText.classList.add("headertext");
        div.appendChild(headerText);

        const para = document.createElement("p");
        para.textContent = "At Ahmed's Heaven, our mission is simple: to create unforgettable dining experiences for every guest. Founded with a passion for global cuisines and a love for fresh, high-quality ingredients, we bring together flavors from around the world under one roof. Our chefs craft each dish with care, and our team is dedicated to making every visit warm, welcoming, and memorable. Whether you’re celebrating a special occasion or just grabbing a bite, Flavor Haven is your destination for delicious food and exceptional service."
        para.classList.add("para");
        div.appendChild(para);
}