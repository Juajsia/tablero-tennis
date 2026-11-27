const formulario = document.getElementById("formulario-juego");
const tablero = document.getElementById("tablero-juego");
tablero.hidden = true

const bJugador1 = document.getElementById("bPlayer1")
const bJugador2 = document.getElementById("bPlayer2")
const bReset = document.getElementById("reset")

bReset.addEventListener("click", reiniciarJuego)


formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const jugador1 = document.getElementById("player1").value.trim();
    const jugador2 = document.getElementById("player2").value.trim();

    const tJugador1 = document.getElementById("tPlayer1")
    const tJugador2 = document.getElementById("tPlayer2")

    formulario.hidden = true;
    tablero.hidden = false

    tJugador1.textContent = jugador1
    tJugador2.textContent = jugador2

    bJugador1.textContent = jugador1
    bJugador2.textContent = jugador2

    partido.jugadores[0].nombre = jugador1
    partido.jugadores[1].nombre = jugador2

    console.log(partido)
});

const partido = {
    jugadores: [
        { nombre: "Pedrito", sets: [0, 0, 0], puntosJuego: 0, puntosTieBreak: 0 },
        { nombre: "Manolito", sets: [0, 0, 0], puntosJuego: 0, puntosTieBreak: 0 }
    ],
    setActual: 0,
    tieBreak: false,
    terminado: false,
    ganador: null
};

const botones = [
    bJugador1, bJugador2
];

botones.forEach((boton, indice) => {
    boton.addEventListener("click", () => registrarPunto(indice));
});

function registrarPunto(indiceJugador) {
    if (partido.terminado) return;

    if (partido.tieBreak) {
        registrarPuntoTieBreak(indiceJugador);
    } else {
        registrarPuntoJuego(indiceJugador);
    }

    actualizarInterfaz();
    console.log(partido)
}

function registrarPuntoJuego(indiceJugador) {
    const rival = 1 - indiceJugador;

    partido.jugadores[indiceJugador].puntosJuego++;

    const puntos = partido.jugadores[indiceJugador].puntosJuego;
    const puntosRival = partido.jugadores[rival].puntosJuego;

    // Gana el juego con al menos 4 puntos y 2 de diferencia.
    if (puntos >= 4 && puntos - puntosRival >= 2) {
        ganarJuego(indiceJugador);
    }
}

function ganarJuego(indiceJugador) {
    partido.jugadores[indiceJugador].sets[partido.setActual]++;
    partido.jugadores.forEach(jugador => {
        jugador.puntosJuego = 0;
    });

    const juegosJugador = partido.jugadores[indiceJugador].sets[partido.setActual];
    const juegosRival = partido.jugadores[1 - indiceJugador].sets[partido.setActual];

    // En este ejemplo, el tie-break comienza al llegar a 6-6.
    partido.tieBreak = juegosJugador === 6 && juegosRival === 6;

    if (juegosJugador >= 6 && juegosJugador - juegosRival >= 2) {
        ganarSet(indiceJugador);
    }
}

function registrarPuntoTieBreak(indiceJugador) {
    partido.jugadores[indiceJugador].puntosTieBreak++;

    const puntos = partido.jugadores[indiceJugador].puntosTieBreak;
    const puntosRival = partido.jugadores[1 - indiceJugador].puntosTieBreak;

    if (puntos >= 7 && puntos - puntosRival >= 2) {
        // El ganador del tie-break gana el set 7-6.
        partido.jugadores[indiceJugador].sets[partido.setActual] = 7;
        partido.jugadores[1 - indiceJugador].sets[partido.setActual] = 6;

        partido.jugadores.forEach(jugador => {
            jugador.puntosTieBreak = 0;
        });

        partido.tieBreak = false;
        ganarSet(indiceJugador);
    }
}

function ganarSet(indiceJugador) {
    const setsGanados = partido.jugadores[indiceJugador].sets
        .filter((_, indice) => indice <= partido.setActual)
        .filter(set => set >= 6).length;

    // Gana el partido al ganar 2 de los 3 sets.
    if (setsGanados >= 2) {
        partido.terminado = true;
        partido.ganador = indiceJugador;
        pintarGanador()
        bReset.hidden = false
        return;
    }

    partido.setActual++;
    partido.tieBreak = false;
}

// partido.jugadores[0].sets[partido.setActual]

function obtenerPuntuacionJuego(indiceJugador) {
    const puntosJugador = partido.jugadores[indiceJugador].puntosJuego;
    const puntosRival = partido.jugadores[1 - indiceJugador].puntosJuego;

    if (puntosJugador >= 3 && puntosRival >= 3) {
        if (puntosJugador === puntosRival) return "40";
        if (puntosJugador === puntosRival + 1) return "A";
        return "40";
    }

    const puntuaciones = ["0", "15", "30", "40"];
    return puntuaciones[puntosJugador] ?? "40";
}

function actualizarInterfaz() {
    const puntajes = document.querySelectorAll('.puntuacion-actual')
    const set1 = document.querySelectorAll('.set1')
    const set2 = document.querySelectorAll('.set2')
    const set3 = document.querySelectorAll('.set3')


    puntajes[0].textContent = obtenerPuntuacionJuego(0)
    puntajes[1].textContent = obtenerPuntuacionJuego(1)

    set1[0].textContent = partido.jugadores[0].sets[0]
    set1[1].textContent = partido.jugadores[1].sets[0]

    set2[0].textContent = partido.jugadores[0].sets[1]
    set2[1].textContent = partido.jugadores[1].sets[1]

    set3[0].textContent = partido.jugadores[0].sets[2]
    set3[1].textContent = partido.jugadores[1].sets[2]

}

function pintarGanador() {
    const winner = document.querySelector('h4')
    winner.textContent = `El ganador es: ${partido.jugadores[partido.ganador].nombre}`
}

function reiniciarJuego() {
    partido.jugadores.forEach(jugador => {
        jugador.sets = [0, 0, 0]
        jugador.puntosJuego = 0
        jugador.puntosTieBreak = 0
    })
    partido.setActual = 0
    partido.tieBreak = false
    partido.terminado = false
    partido.ganador = null

    document.querySelectorAll('.set1, .set2, .set3').forEach(celda => {
        celda.textContent = "—"
    })
    document.querySelectorAll('.puntuacion-actual').forEach(celda => {
        celda.textContent = "0"
    })
    document.querySelector('h4').textContent = ""

    bReset.hidden = true
    tablero.hidden = true
    formulario.hidden = false
}