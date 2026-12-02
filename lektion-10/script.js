
const product = { product: "bulle", price: 2.5 };
console.log(product);
const productJSON = JSON.stringify(product); // serialisera till JSON-teckensträng
console.log(productJSON); 
console.log(JSON.parse(productJSON)); // deserialisera tillbaka till JS-objekt

const JSONstring = '[ "ett", 2, 3, false, "false", { "foo": "bar" }]';
console.log(JSONstring); 
console.log(JSON.parse(JSONstring));

async function getJoke() {
    try {
        const resp = await fetch('https://icanhazdadjoke.com/', {
            headers: { "Accept": "application/json" }
        });
        if (!resp.ok) throw new Error(`HTTP error: ${resp.status}`);

        const jokeObj = await resp.json(); // deserialiserar JSON
        
        document.getElementById('joke').innerHTML = `
            ${jokeObj.joke} 
            <a href="https://icanhazdadjoke.com/j/${jokeObj.id}">(source)</a>
        `;

        console.log(`joke id: ${jokeObj.id}`);

    } catch (error) {
        console.log(error);
        document.getElementById('joke').textContent = `
            ERROR: Någonting gick snett!
        `;

    }

}

getJoke();


