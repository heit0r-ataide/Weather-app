async function fetchData() {
    try{
        let pokemonName = document.getElementById("pokemonName").value.toLowerCase()
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)

        if (!response.ok) {
            throw new Error("Could not fetch resource")
        }

       const data = await response.json()
       const pokemonSprite = data.sprites.front_default
       const pokemonshow = document.getElementById("showpokemon")

       pokemonshow.src = pokemonSprite
       pokemonshow.style.display = "flex"
    }
    catch(error){
        console.error(error)
    }
}