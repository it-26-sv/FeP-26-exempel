const menu = [
    { id: "recept-1", title: "Glögg", image: "glogg_illustration"},
    { id: "recept-2", title: "Pepparkaka", image: "pepparkakor_illustration"},
    { id: "recept-3", title: "Lussekatt", image: "lussekatter_illustration"}
];

for (const item of menu) {
    const menuItem = document.createElement("div");
    menuItem.dataset.recipe = item.id;
    menuItem.dataset.image = item.image;
    menuItem.textContent = item.title;
    document.getElementById('menu').append(menuItem);
}

async function getRecipe(recipe) {
    const resp = await fetch(`./content/${recipe}.txt`);
    const recipeMd = await resp.text();

    document.getElementById('recipe').innerHTML = marked.parse(recipeMd);
}

function getImage(image) {
    document.getElementById('recipe-img').src = `./images/${image}.png`;
}

document.querySelector('nav').addEventListener('click', evt => {
    const recipe = evt.target.dataset.recipe;
    const image = evt.target.dataset.image;
    if (!recipe) return;
    getRecipe(recipe);
    getImage(image);

});



