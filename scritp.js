let padre = document.getElementById("mm2")
let charizard = document.getElementById("mr")
let blastoise = document.getElementById("fnaf")
let aro = document.getElementById("latam")
let mano = document.getElementById("rr")
let rallo = document.getElementById("rel")
let agujero = document.getElementById("rrel")
let rallo2 = document.getElementById("tnt")
let vida = document.getElementById("vd")
let dialogo = document.getElementById("murder")
let vida2 = document.getElementById("mm3")
let sapn1 = document.getElementById("sapm")
let sapm2 = document.getElementById("piñata")
let huracan = document.getElementById("fan")

let charizardObj = {
    nombre: "Charizard",
    vida: 500000
}
let blastoiseObj = {
    nombre: "Blastoise",
    vida: 500000
}
sapn1.textContent = blastoiseObj.vida
sapm2.textContent = charizardObj.vida
function reiniciar() {
    charizardObj.vida = 5000000;
    blastoiseObj.vida = 5000000;
    sapm2.textContent = charizardObj.vida;
    sapn1.textContent = blastoiseObj.vida;
    murder.textContent = "¡Juego reiniciado! Que comience la batalla";
}
function contraataque() {
    blastoise.classList.add("Blastoise1")
    charizard.classList.add("daño")
    charizardObj.vida -= 10000
    sapm2.textContent = charizardObj.vida
    murder.textContent = "Blastoise contraatacó"
    if(charizardObj.vida <1){
        sapm2.textContent=0
        alert("game over")
    }
    setTimeout(function() {
        blastoise.classList.remove("Blastoise1")
        charizard.classList.remove("daño")
    }, 1000)
}

function ataque(n) {
    if (n == 1) {
        charizard.classList.add("ataque1")
        blastoise.classList.add("Blastoise1")
        blastoiseObj.vida -= 3000
        sapn1.textContent = blastoiseObj.vida
        murder.textContent = "Charizard atacó a Blastoise con súper puño"
        setTimeout(
            function() {
                charizard.classList.remove("ataque1")
                blastoise.classList.remove("Blastoise1")
            }, 1500
        )
    }
    else if (n == 2) {
        aro.classList.add("ataque2")
        blastoise.classList.add("Blastoise1")
        blastoiseObj.vida -= 1000
        sapn1.textContent = blastoiseObj.vida
        murder.textContent = "Charizard atacó a Blastoise con aro de fuego"
        setTimeout(
            function() {
                aro.classList.remove("ataque2")
                blastoise.classList.remove("Blastoise1")
            }, 1200
        )
    }
    else if (n == 3) {
        rallo.classList.add("rallo1")
        blastoise.classList.add("Blastoise1")
        blastoiseObj.vida -= 2000
        sapn1.textContent = blastoiseObj.vida
        murder.textContent = "Charizard atacó a Blastoise con dragón de fuego"
        setTimeout(
            function() {
                rallo.classList.remove("rallo1")
                blastoise.classList.remove("Blastoise1")
            }, 1200
        )
    }
    else if (n == 4) {
        blastoise.classList.add("Blastoise1")
        agujero.classList.add("agujero1")
        blastoiseObj.vida -= 5000
        sapn1.textContent = blastoiseObj.vida
        murder.textContent = "Charizard atacó a Blastoise con agujero negro omega de fuego"
        setTimeout(
            function() {
                blastoise.classList.remove("Blastoise1")
                agujero.classList.remove("agujero1")
            }, 1000
        )
    }
    else if (n == 5) {
        rallo2.classList.add("rallo4")
        blastoise.classList.add("Blastoise1")
        blastoiseObj.vida -= 10000
        sapn1.textContent = blastoiseObj.vida
        murder.textContent = "Charizard atacó a Blastoise con dragón de fuego OP"
        setTimeout(
            function() {
                rallo2.classList.remove("rallo4")
                blastoise.classList.remove("Blastoise1")
            }, 1200
        )
    }
    setTimeout(
        function() {
            if(blastoiseObj.vida >0){
                contraataque()
            }
            else {
                alert("you win")
            }
        }, 2000
    )
}
