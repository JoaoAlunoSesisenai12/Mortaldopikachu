async function PegaPersonagem(){

    const numero1 = Math.floor(Math.random() * (150 - 1) + 1)
    const resposta1 = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero1}`)
    const numero2 = Math.floor(Math.random() * (826 - 1) + 1)
    const resposta2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero2}`)
    
    const imagem1 = document.getElementById("imagemPersonagem1") 
    const imagem2 = document.getElementById("imagemPersonagem2") 

    if(resposta1.status == 200 && resposta2.status == 200){

        const objeto1 = await resposta1.json()
        const objeto2 = await resposta2.json()
        imagem1.src = objeto1.sprites.front_default
        imagem2.src = objeto2.sprites.front_default
        
    }

}

