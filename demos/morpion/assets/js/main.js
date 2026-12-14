const gamecontainer = document.querySelector("#game-container")
const btnjcj = document.querySelector("#btn-jcj")
const btnjco = document.querySelector("#btn-jco")
const btnjcjfour = document.querySelector("#btn-jcj-four")
const btnjcofour = document.querySelector("#btn-jco-four")
let autobot = false
let gridmorpion = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
]
let click = 0
let firstend = false
let pfour = false

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

btnjcj.addEventListener("click", () => {
    displaygrid()
})

btnjco.addEventListener("click", () => {
    autobot = true
    displaygrid()
})

btnjcjfour.addEventListener("click", () => {
    pfour = true
    gridmorpion = [
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""]
    ]
    displaygrid()
})

btnjcofour.addEventListener("click", () => {
    pfour = true
    autobot = true
    gridmorpion = [
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""]
    ]
    displaygrid()
})

function displaygrid() {
    gamecontainer.innerHTML = ""
    gridmorpion.forEach((row, i) => {
        const rowcontainer = document.createElement("div")
        rowcontainer.classList.add("row")
        gamecontainer.appendChild(rowcontainer)
        row.forEach((cell, j) => {
            const cellcontainer = document.createElement("div")
            cellcontainer.classList.add("cell")
            switch (cell) {
                case "X":
                    cellcontainer.textContent = "X"
                    break;
                case "O":
                    cellcontainer.textContent = "O"
                    break
                default:
                    break;
            }
            rowcontainer.appendChild(cellcontainer)
            cellcontainer.addEventListener("click", () => {
                morpionorder(cellcontainer, i, j)
                if (pfour == true) {
                    puissancend()
                    if (click >= 42 & firstend == false) {
                        endmenu("aucun")
                        return
                    }
                } else {
                    endgame()
                    if (click >= 9 && firstend == false) {
                        endmenu("aucun")
                        return
                    }
                }
            })
        })
    })
}

function morpionorder(cellcontainer, i, j) {
    if (cellcontainer.innerHTML == "") {
        click++
    }
    if (click % 2 == 0 && cellcontainer.innerHTML == "" && autobot == false) {
        gridmorpion[i][j] = "O"
    } else if (cellcontainer.innerHTML == "") {

        gridmorpion[i][j] = "X"
    }
    displaygrid()
    if (autobot == true && cellcontainer.innerHTML == "") {
        click++
        bot(cellcontainer)
    }
}

function endgame() {
    for (let i = 0; i < gridmorpion.length; i++) {
        if (gridmorpion[i][0] != "" && gridmorpion[i][0] == gridmorpion[i][1] && gridmorpion[i][1] == gridmorpion[i][2]) {
            endmenu(gridmorpion[i][0])
            firstend = true

        } else if (gridmorpion[0][i] != "" && gridmorpion[0][i] == gridmorpion[1][i] && gridmorpion[1][i] == gridmorpion[2][i]) {
            endmenu(gridmorpion[0][i])
            firstend = true
        }
    }
    if (gridmorpion[0][0] != "" && gridmorpion[0][0] == gridmorpion[1][1] && gridmorpion[1][1] == gridmorpion[2][2]) {
        endmenu(gridmorpion[0][0])
        firstend = true
    } else if (gridmorpion[2][0] != "" && gridmorpion[2][0] == gridmorpion[1][1] && gridmorpion[1][1] == gridmorpion[0][2]) {
        endmenu(gridmorpion[2][0])
        firstend = true
    }
}

function endmenu(symbol) {
    gamecontainer.innerHTML = ""
    const endscreen = document.createElement("div")
    endscreen.classList.add("menu")
    gamecontainer.appendChild(endscreen)
    const endtitle = document.createElement("h2")
    endscreen.appendChild(endtitle)
    endtitle.textContent = "Bien Jouée le Gagnant est " + symbol
    if (symbol == "aucun") {
        endtitle.textContent = "Match Nul"
    }
    const restartbtn = document.createElement("button")
    restartbtn.classList.add("btn")
    restartbtn.textContent = "Recommencer"
    endscreen.appendChild(restartbtn)
    restartbtn.addEventListener("click", () => {
        location.reload(true)
    })
}

function bot(cellcontainer) {
    if (click <= 8 && pfour == false) {
        let randomnbr = randomize(0, gridmorpion.length - 1)
        let randomnbr2 = randomize(0, gridmorpion.length - 1)
        while (gridmorpion[randomnbr][randomnbr2] != "") {
            randomnbr = randomize(0, gridmorpion.length - 1)
            randomnbr2 = randomize(0, gridmorpion.length - 1)
        }
        if (gridmorpion[randomnbr][randomnbr2] == "") {
            gridmorpion[randomnbr][randomnbr2] = "O"
            cellcontainer.innerHTML = "O"
        }
        displaygrid()
    } else if (click <= 41 && pfour == true) {
        let randomnbr = randomize(0, gridmorpion.length - 1)
        let randomnbr2 = randomize(0, gridmorpion.length - 1)
        while (gridmorpion[randomnbr][randomnbr2] != "") {
            randomnbr = randomize(0, gridmorpion.length - 1)
            randomnbr2 = randomize(0, gridmorpion.length - 1)
        }
        if (gridmorpion[randomnbr][randomnbr2] == "") {
            gridmorpion[randomnbr][randomnbr2] = "O"
            cellcontainer.innerHTML = "O"
        }
        displaygrid()
    }
}


function puissancend() {
    for (let i = 0; i < gridmorpion.length; i++) {
        for (let j = 0; j < gridmorpion[i].length; j++) {
            if (gridmorpion[i][j + 3] && gridmorpion[i][j] != "" && gridmorpion[i][j] == gridmorpion[i][j + 1] && gridmorpion[i][j + 1] == gridmorpion[i][j + 2] && gridmorpion[i][j + 2] == gridmorpion[i][j + 3]) {
                endmenu(gridmorpion[i][j])
                firstend = true
            }
            if (gridmorpion[i + 3] && gridmorpion[i + 3][j] && gridmorpion[i][j] != "" && gridmorpion[i][j] == gridmorpion[i + 1][j] && gridmorpion[i + 1][j] == gridmorpion[i + 2][j] && gridmorpion[i + 2][j] == gridmorpion[i + 3][j]) {
                endmenu(gridmorpion[i][j])
                firstend = true
            }
            if (gridmorpion[i + 3] && gridmorpion[i + 3][j + 3] && gridmorpion[i][j] != "" && gridmorpion[i][j] == gridmorpion[i + 1][j + 1] && gridmorpion[i + 1][j + 1] == gridmorpion[i + 2][j + 2] && gridmorpion[i + 2][j + 2] == gridmorpion[i + 3][j + 3]) {
                endmenu(gridmorpion[i][j])
                firstend = true
            }
            if (gridmorpion[i - 3] && gridmorpion[i - 3][j + 3] && gridmorpion[i][j] != "" && gridmorpion[i][j] == gridmorpion[i - 1][j + 1] && gridmorpion[i - 1][j + 1] == gridmorpion[i - 2][j + 2] && gridmorpion[i - 2][j + 2] == gridmorpion[i - 3][j + 3]) {
                endmenu(gridmorpion[i][j])
                firstend = true
            }
        }
    }
}
