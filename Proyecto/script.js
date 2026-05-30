/* ======================================
   NOOBY DELUXE
   SCRIPT.JS - PARTE 1
====================================== */

/* ======================================
   DATOS DE NOOBY
====================================== */

const nooby = {

    hunger:100,
    fun:100,
    energy:100,
    health:100,
    clean:100,

    coins:100,

    level:1,
    xp:0,

    sick:false,

    emotion:"happy",

    animation:"idle"

};

/* ======================================
   ALMACÉN
====================================== */

const storage = {

    foods:{},

    potions:{},

    hats:{},

    suits:{}

};

/* ======================================
   EQUIPAMIENTO
====================================== */

const equipment = {

    hat:null,

    suit:null

};

/* ======================================
   HABITACIÓN
====================================== */

let currentRoom = "living";

let busy = false;

/* ======================================
   REFERENCIAS
====================================== */

const hungerBar =
document.getElementById("hungerBar");

const funBar =
document.getElementById("funBar");

const energyBar =
document.getElementById("energyBar");

const healthBar =
document.getElementById("healthBar");

const cleanBar =
document.getElementById("cleanBar");

const hungerText =
document.getElementById("hungerText");

const funText =
document.getElementById("funText");

const energyText =
document.getElementById("energyText");

const healthText =
document.getElementById("healthText");

const cleanText =
document.getElementById("cleanText");

const coinsText =
document.getElementById("coinsText");

const levelText =
document.getElementById("levelText");

const xpText =
document.getElementById("xpText");

const roomContent =
document.getElementById("roomContent");

const messageText =
document.getElementById("messageText");

const actionPanel =
document.getElementById("actionPanel");

const actionTitle =
document.getElementById("actionTitle");

const actionFill =
document.getElementById("actionFill");

const body =
document.getElementById("body");

const mouth =
document.getElementById("mouth");

const hatLayer =
document.getElementById("hatLayer");

const suitLayer =
document.getElementById("suitLayer");

/* ======================================
   MENSAJES
====================================== */

function showMessage(text){

    messageText.textContent =
    text;

}

/* ======================================
   LIMITAR ESTADÍSTICAS
====================================== */

function clampStats(){

    nooby.hunger =
    Math.max(0,
    Math.min(
    100,
    nooby.hunger));

    nooby.fun =
    Math.max(0,
    Math.min(
    100,
    nooby.fun));

    nooby.energy =
    Math.max(0,
    Math.min(
    100,
    nooby.energy));

    nooby.health =
    Math.max(0,
    Math.min(
    100,
    nooby.health));

    nooby.clean =
    Math.max(0,
    Math.min(
    100,
    nooby.clean));

}

/* ======================================
   EXPRESIONES
====================================== */

function updateEmotion(){

    if(nooby.sick){

        nooby.emotion =
        "sick";

        mouth.style.borderBottom =
        "4px solid red";

        return;
    }

    if(nooby.energy < 20){

        nooby.emotion =
        "sleepy";

        mouth.style.borderBottom =
        "4px solid gray";

        return;
    }

    if(nooby.hunger < 20){

        nooby.emotion =
        "hungry";

        mouth.style.borderBottom =
        "4px solid orange";

        return;
    }

    if(nooby.fun < 20){

        nooby.emotion =
        "sad";

        mouth.style.borderBottom =
        "4px solid blue";

        return;
    }

    nooby.emotion =
    "happy";

    mouth.style.borderBottom =
    "4px solid black";

}

/* ======================================
   ACTUALIZAR INTERFAZ
====================================== */

function updateUI(){

    hungerBar.style.width =
    nooby.hunger + "%";

    funBar.style.width =
    nooby.fun + "%";

    energyBar.style.width =
    nooby.energy + "%";

    healthBar.style.width =
    nooby.health + "%";

    cleanBar.style.width =
    nooby.clean + "%";

    hungerText.textContent =
    Math.floor(nooby.hunger);

    funText.textContent =
    Math.floor(nooby.fun);

    energyText.textContent =
    Math.floor(nooby.energy);

    healthText.textContent =
    Math.floor(nooby.health);

    cleanText.textContent =
    Math.floor(nooby.clean);

    coinsText.textContent =
    nooby.coins;

    levelText.textContent =
    nooby.level;

    xpText.textContent =
    nooby.xp;

    updateEmotion();

}

/* ======================================
   XP
====================================== */

function gainXP(amount){

    nooby.xp += amount;

    const needed =
    nooby.level * 100;

    if(nooby.xp >= needed){

        nooby.xp -= needed;

        nooby.level++;

        nooby.coins += 100;

        showMessage(
        "¡Nivel "
        + nooby.level +
        " alcanzado!"
        );

    }

}

/* ======================================
   GUARDADO
====================================== */

function saveGame(){

    localStorage.setItem(

    "noobyDeluxe",

    JSON.stringify({

        nooby,

        storage,

        equipment,

        currentRoom

    })

    );

}

function loadGame(){

    const save =
    localStorage.getItem(
    "noobyDeluxe"
    );

    if(!save){

        return;
    }

    const data =
    JSON.parse(save);

    Object.assign(
    nooby,
    data.nooby
    );

    Object.assign(
    storage,
    data.storage
    );

    Object.assign(
    equipment,
    data.equipment
    );

    currentRoom =
    data.currentRoom;

}

/* ======================================
   ACCIONES
====================================== */

function startAction(
title,
seconds,
callback
){

    if(busy){

        return;
    }

    busy = true;

    actionPanel.style.display =
    "block";

    actionTitle.textContent =
    title;

    actionFill.style.width =
    "0%";

    let progress = 0;

    const interval =
    setInterval(()=>{

        progress +=
        100 /
        (seconds * 10);

        actionFill.style.width =
        progress + "%";

    },100);

    setTimeout(()=>{

        clearInterval(
        interval
        );

        actionPanel.style.display =
        "none";

        busy = false;

        callback();

        updateUI();

    },seconds * 1000);

}

/* ======================================
   CAMBIO DE HABITACIÓN
====================================== */

function changeRoom(room){

    currentRoom = room;

    roomContent.innerHTML = "";

    switch(room){

        case "living":

        roomContent.innerHTML =

        `
        <h2>Sala</h2>

        <button
        onclick="petNooby()">

        Jugar con Nooby

        </button>
        `;

        break;

        case "kitchen":

        roomContent.innerHTML =

        `
        <h2>Cocina</h2>

        <p>
        Aquí aparecerán
        alimentos.
        </p>
        `;

        break;

        case "bathroom":

        roomContent.innerHTML =

        `
        <h2>Baño</h2>

        <button
        onclick="bathNooby()">

        Bañar

        </button>
        `;

        break;

        case "bedroom":

        roomContent.innerHTML =

        `
        <h2>Dormitorio</h2>

        <button
        onclick="sleepNooby()">

        Dormir

        </button>
        `;

        break;

        case "lab":

        roomContent.innerHTML =

        `
        <h2>Laboratorio</h2>
        `;

        break;

        case "games":

        roomContent.innerHTML =

        `
        <h2>Juegos</h2>
        `;

        break;

        case "shop":

        roomContent.innerHTML =

        `
        <h2>Tienda</h2>
        `;

        break;

    }

}

/* ======================================
   ACCIONES BÁSICAS
====================================== */

function petNooby(){

    startAction(

    "Jugando",

    4,

    ()=>{

        nooby.fun += 15;

        gainXP(10);

        showMessage(
        "Nooby se divirtió."
        );

    }

    );

}

function sleepNooby(){

    startAction(

    "Durmiendo",

    10,

    ()=>{

        nooby.energy += 50;

        gainXP(15);

        showMessage(
        "Nooby descansó."
        );

    }

    );

}

function bathNooby(){

    startAction(

    "Bañándose",

    6,

    ()=>{

        nooby.clean += 50;

        gainXP(10);

        showMessage(
        "Nooby quedó limpio."
        );

    }

    );

}

/* ======================================
   DEGRADACIÓN NATURAL
====================================== */

setInterval(()=>{

    nooby.hunger -= 0.15;

    nooby.fun -= 0.10;

    nooby.clean -= 0.08;

    nooby.energy -= 0.05;

    if(nooby.sick){

        nooby.health -= 0.15;
    }

    clampStats();

    updateUI();

},1000);

/* ======================================
   AUTOGUARDADO
====================================== */

setInterval(()=>{

    saveGame();

},5000);

/* ======================================
   INICIO
====================================== */

loadGame();

changeRoom(currentRoom);

updateUI();

showMessage(
"Bienvenido a Nooby Deluxe"
);
/* ======================================
   NOOBY DELUXE
   SCRIPT.JS - PARTE 2
====================================== */

/* ======================================
   BASE DE DATOS
====================================== */

const foods = {

    cookie:{
        name:"Galleta",
        price:5,
        hunger:15
    },

    apple:{
        name:"Manzana",
        price:10,
        hunger:25
    },

    burger:{
        name:"Hamburguesa",
        price:25,
        hunger:45
    },

    pizza:{
        name:"Pizza",
        price:40,
        hunger:65
    }

};

const potions = {

    medicine:{
        name:"Medicina",
        price:30
    },

    energy:{
        name:"Poción Energía",
        price:100
    },

    health:{
        name:"Poción Salud",
        price:60
    }

};

/* ======================================
   COSMÉTICOS
====================================== */

const hats = {

    cap:{
        name:"Gorra",
        price:80,
        className:"hat-cap"
    },

    crown:{
        name:"Corona",
        price:250,
        className:"hat-crown"
    }

};

const suits = {

    formal:{
        name:"Traje Formal",
        price:200,
        className:"suit-formal"
    },

    robot:{
        name:"Robot",
        price:400,
        className:"suit-robot"
    }

};

/* ======================================
   STORAGE INICIAL
====================================== */

if(!storage.foods){

    storage.foods = {};
}

if(!storage.potions){

    storage.potions = {};
}

if(!storage.hats){

    storage.hats = {};
}

if(!storage.suits){

    storage.suits = {};
}

/* ======================================
   COMPRAS
====================================== */

function buyFood(id){

    const item =
    foods[id];

    if(
        nooby.coins <
        item.price
    ){

        showMessage(
        "No tienes monedas."
        );

        return;
    }

    nooby.coins -=
    item.price;

    if(
        !storage.foods[id]
    ){

        storage.foods[id] = 0;
    }

    storage.foods[id]++;

    updateStorage();

    updateUI();

    showMessage(
    item.name +
    " almacenada."
    );
}

function buyPotion(id){

    const item =
    potions[id];

    if(
        nooby.coins <
        item.price
    ){

        showMessage(
        "No tienes monedas."
        );

        return;
    }

    nooby.coins -=
    item.price;

    if(
        !storage.potions[id]
    ){

        storage.potions[id] = 0;
    }

    storage.potions[id]++;

    updateStorage();

    updateUI();

    showMessage(
    item.name +
    " almacenada."
    );
}

/* ======================================
   CONSUMIR COMIDA
====================================== */

function eatFood(id){

    if(
        !storage.foods[id]
    ){

        showMessage(
        "No tienes este alimento."
        );

        return;
    }

    const item =
    foods[id];

    startAction(

    "Comiendo " +
    item.name,

    5,

    ()=>{

        let gained = 0;

        const interval =
        setInterval(()=>{

            gained += 5;

            nooby.hunger += 5;

            updateUI();

            if(
                gained >=
                item.hunger
            ){

                clearInterval(
                interval
                );

            }

        },300);

        storage.foods[id]--;

        if(
            storage.foods[id] <= 0
        ){

            delete storage.foods[id];
        }

        updateStorage();

        gainXP(10);

    });

}

/* ======================================
   USAR MEDICINA
====================================== */

function useMedicine(){

    if(
        !storage.potions.medicine
    ){

        return;
    }

    startAction(

    "Tomando medicina",

    4,

    ()=>{

        nooby.sick =
        false;

        nooby.health +=
        30;

        storage.potions
        .medicine--;

        gainXP(10);

        updateStorage();

        updateUI();

    });

}

/* ======================================
   USAR ENERGÍA
====================================== */

function useEnergyPotion(){

    if(
        !storage.potions.energy
    ){

        return;
    }

    startAction(

    "Tomando energía",

    3,

    ()=>{

        nooby.energy +=
        70;

        storage.potions
        .energy--;

        gainXP(15);

        updateStorage();

        updateUI();

    });

}

/* ======================================
   USAR SALUD
====================================== */

function useHealthPotion(){

    if(
        !storage.potions.health
    ){

        return;
    }

    startAction(

    "Tomando salud",

    3,

    ()=>{

        nooby.health +=
        50;

        storage.potions
        .health--;

        gainXP(10);

        updateStorage();

        updateUI();

    });

}

/* ======================================
   ENFERMEDADES
====================================== */

setInterval(()=>{

    if(
        nooby.sick
    ){

        return;
    }

    const risk =

    (
        100 -
        nooby.clean
    ) / 100;

    if(
        Math.random() <
        risk * 0.02
    ){

        nooby.sick = true;

        showMessage(
        "Nooby se enfermó."
        );

    }

},30000);

/* ======================================
   COSMÉTICOS
====================================== */

function buyHat(id){

    const item =
    hats[id];

    if(
        nooby.coins <
        item.price
    ){

        return;
    }

    nooby.coins -=
    item.price;

    storage.hats[id] =
    true;

    updateStorage();

    updateUI();
}

function buySuit(id){

    const item =
    suits[id];

    if(
        nooby.coins <
        item.price
    ){

        return;
    }

    nooby.coins -=
    item.price;

    storage.suits[id] =
    true;

    updateStorage();

    updateUI();
}

function equipHat(id){

    equipment.hat = id;

    renderCosmetics();
}

function equipSuit(id){

    equipment.suit = id;

    renderCosmetics();
}

/* ======================================
   RENDER COSMÉTICOS
====================================== */

function renderCosmetics(){

    hatLayer.innerHTML = "";
    suitLayer.innerHTML = "";

    if(
        equipment.hat
    ){

        const div =
        document.createElement(
        "div"
        );

        div.className =
        hats[
        equipment.hat
        ].className;

        hatLayer.appendChild(
        div
        );
    }

    if(
        equipment.suit
    ){

        const div =
        document.createElement(
        "div"
        );

        div.className =
        suits[
        equipment.suit
        ].className;

        suitLayer.appendChild(
        div
        );
    }

}

/* ======================================
   STORAGE VISUAL
====================================== */

function updateStorage(){

    const panel =
    document.getElementById(
    "storageItems"
    );

    panel.innerHTML = "";

    Object.keys(
    storage.foods
    ).forEach(id=>{

        panel.innerHTML +=

        `
        <div class="itemCard">

            <h3>
            ${foods[id].name}
            </h3>

            <p>
            x${storage.foods[id]}
            </p>

            <button
            onclick="
            eatFood('${id}')
            ">
            Usar
            </button>

        </div>
        `;

    });

    Object.keys(
    storage.potions
    ).forEach(id=>{

        panel.innerHTML +=

        `
        <div class="itemCard">

            <h3>
            ${potions[id].name}
            </h3>

            <p>
            x${storage.potions[id]}
            </p>

        </div>
        `;

    });

}

/* ======================================
   NUEVAS HABITACIONES
====================================== */

const originalChangeRoom =
changeRoom;

changeRoom = function(room){

    originalChangeRoom(
    room
    );

    if(
        room ===
        "kitchen"
    ){

        roomContent.innerHTML =

        `
        <h2>Cocina</h2>

        <button onclick="buyFood('cookie')">
        Comprar Galleta
        </button>

        <button onclick="buyFood('apple')">
        Comprar Manzana
        </button>

        <button onclick="buyFood('burger')">
        Comprar Hamburguesa
        </button>

        <button onclick="buyFood('pizza')">
        Comprar Pizza
        </button>
        `;
    }

    if(
        room ===
        "lab"
    ){

        roomContent.innerHTML =

        `
        <h2>Laboratorio</h2>

        <button onclick="buyPotion('medicine')">
        Medicina
        </button>

        <button onclick="buyPotion('health')">
        Salud
        </button>

        <button onclick="buyPotion('energy')">
        Energía
        </button>

        <hr>

        <button onclick="useMedicine()">
        Usar Medicina
        </button>

        <button onclick="useHealthPotion()">
        Usar Salud
        </button>

        <button onclick="useEnergyPotion()">
        Usar Energía
        </button>
        `;
    }

    if(
        room ===
        "shop"
    ){

        roomContent.innerHTML =

        `
        <h2>Tienda</h2>

        <button onclick="buyHat('cap')">
        Comprar Gorra
        </button>

        <button onclick="buyHat('crown')">
        Comprar Corona
        </button>

        <button onclick="buySuit('formal')">
        Comprar Formal
        </button>

        <button onclick="buySuit('robot')">
        Comprar Robot
        </button>

        <hr>

        <button onclick="equipHat('cap')">
        Equipar Gorra
        </button>

        <button onclick="equipHat('crown')">
        Equipar Corona
        </button>

        <button onclick="equipSuit('formal')">
        Equipar Formal
        </button>

        <button onclick="equipSuit('robot')">
        Equipar Robot
        </button>
        `;
    }

};

/* ======================================
   INICIO PARTE 2
====================================== */

renderCosmetics();
updateStorage();
updateUI();
/* ======================================
   NOOBY DELUXE
   SCRIPT.JS - PARTE 3A
   ANIMACIONES Y CICLO DÍA/NOCHE
====================================== */

/* ======================================
   REFERENCIAS VISUALES
====================================== */

const noobyElement =
document.getElementById(
"nooby"
);

const leftArm =
document.getElementById(
"leftArm"
);

const rightArm =
document.getElementById(
"rightArm"
);

const roomBackground =
document.getElementById(
"roomBackground"
);

/* ======================================
   ESTADOS DE ANIMACIÓN
====================================== */

function setAnimation(state){

    nooby.animation =
    state;

    noobyElement.classList.remove(
    "anim-eat",
    "anim-sleep",
    "anim-bath",
    "anim-play",
    "anim-sick"
    );

    switch(state){

        case "eat":

            noobyElement.classList.add(
            "anim-eat"
            );

            break;

        case "sleep":

            noobyElement.classList.add(
            "anim-sleep"
            );

            break;

        case "bath":

            noobyElement.classList.add(
            "anim-bath"
            );

            break;

        case "play":

            noobyElement.classList.add(
            "anim-play"
            );

            break;

        case "sick":

            noobyElement.classList.add(
            "anim-sick"
            );

            break;

    }

}

/* ======================================
   EXPRESIONES AVANZADAS
====================================== */

function updateExpression(){

    if(nooby.sick){

        mouth.style.width =
        "40px";

        mouth.style.borderBottom =
        "4px solid red";

        body.style.filter =
        "grayscale(30%)";

        return;
    }

    body.style.filter =
    "none";

    if(nooby.energy < 20){

        mouth.style.width =
        "30px";

        mouth.style.borderBottom =
        "4px solid gray";

        return;
    }

    if(nooby.hunger < 20){

        mouth.style.width =
        "25px";

        mouth.style.borderBottom =
        "4px solid orange";

        return;
    }

    if(nooby.fun < 20){

        mouth.style.width =
        "20px";

        mouth.style.borderBottom =
        "4px solid blue";

        return;
    }

    mouth.style.width =
    "60px";

    mouth.style.borderBottom =
    "4px solid black";

}

/* ======================================
   REEMPLAZAR UPDATE UI
====================================== */

const oldUpdateUI =
updateUI;

updateUI = function(){

    oldUpdateUI();

    updateExpression();

};

/* ======================================
   ACCIONES PROGRESIVAS
====================================== */

function progressiveIncrease(
stat,
amount,
duration
){

    const stepValue =
    amount / duration;

    let elapsed = 0;

    const interval =
    setInterval(()=>{

        elapsed++;

        nooby[stat] +=
        stepValue;

        clampStats();

        updateUI();

        if(
            elapsed >=
            duration
        ){

            clearInterval(
            interval
            );

        }

    },1000);

}

/* ======================================
   COMER ANIMADO
====================================== */

const oldEatFood =
eatFood;

eatFood = function(id){

    if(
        !storage.foods[id]
    ){

        return;
    }

    const item =
    foods[id];

    setAnimation(
    "eat"
    );

    startAction(

    "Comiendo " +
    item.name,

    5,

    ()=>{

        progressiveIncrease(

        "hunger",

        item.hunger,

        5

        );

        storage.foods[id]--;

        if(
            storage.foods[id]
            <= 0
        ){

            delete
            storage.foods[id];
        }

        updateStorage();

        gainXP(10);

        setAnimation(
        "idle"
        );

    });

};

/* ======================================
   DORMIR ANIMADO
====================================== */

sleepNooby = function(){

    setAnimation(
    "sleep"
    );

    startAction(

    "Durmiendo",

    10,

    ()=>{

        progressiveIncrease(

        "energy",

        60,

        10

        );

        gainXP(20);

        setAnimation(
        "idle"
        );

        showMessage(
        "Nooby descansó."
        );

    });

};

/* ======================================
   BAÑO ANIMADO
====================================== */

bathNooby = function(){

    setAnimation(
    "bath"
    );

    startAction(

    "Bañándose",

    7,

    ()=>{

        progressiveIncrease(

        "clean",

        70,

        7

        );

        gainXP(15);

        setAnimation(
        "idle"
        );

        showMessage(
        "Nooby está limpio."
        );

    });

};

/* ======================================
   JUGAR ANIMADO
====================================== */

petNooby = function(){

    setAnimation(
    "play"
    );

    startAction(

    "Jugando",

    5,

    ()=>{

        progressiveIncrease(

        "fun",

        30,

        5

        );

        gainXP(10);

        setAnimation(
        "idle"
        );

        showMessage(
        "Nooby se divirtió."
        );

    });

};

/* ======================================
   ENFERMEDAD VISUAL
====================================== */

setInterval(()=>{

    if(nooby.sick){

        setAnimation(
        "sick"
        );

    }
    else{

        if(
            nooby.animation ===
            "sick"
        ){

            setAnimation(
            "idle"
            );

        }

    }

},1000);

/* ======================================
   CICLO DÍA / NOCHE
====================================== */

let gameHour = 8;

function updateTime(){

    gameHour++;

    if(gameHour > 23){

        gameHour = 0;
    }

    if(
        gameHour >= 6 &&
        gameHour < 18
    ){

        roomBackground.style.background =
        "linear-gradient(#9cdcff,#6ab8ff)";
    }
    else{

        roomBackground.style.background =
        "linear-gradient(#102040,#203060)";
    }

}

setInterval(

updateTime,

60000

);

/* ======================================
   PENALIZACIONES POR DESCUIDO
====================================== */

setInterval(()=>{

    if(
        nooby.hunger < 10
    ){

        nooby.health -= 1;
    }

    if(
        nooby.clean < 10
    ){

        nooby.health -= 1;
    }

    if(
        nooby.energy < 10
    ){

        nooby.health -= 1;
    }

    clampStats();

    updateUI();

},5000);

/* ======================================
   BONIFICACIÓN POR CUIDADO
====================================== */

setInterval(()=>{

    if(

        nooby.hunger > 80 &&
        nooby.fun > 80 &&
        nooby.clean > 80 &&
        nooby.energy > 80 &&
        nooby.health > 80

    ){

        nooby.coins += 5;

        gainXP(2);

        updateUI();

    }

},30000);

/* ======================================
   INICIO PARTE 3A
====================================== */

updateExpression();

updateTime();

showMessage(
"Nooby Deluxe actualizado."
);
/* ======================================
   NOOBY DELUXE
   SCRIPT.JS - PARTE 3B
   MINIJUEGOS
====================================== */

/* ======================================
   UTILIDADES
====================================== */

function canPlayMiniGame(){

    if(busy){

        showMessage(
        "Nooby está ocupado."
        );

        return false;
    }

    if(nooby.energy <= 10){

        showMessage(
        "Nooby está demasiado cansado."
        );

        return false;
    }

    return true;
}

/* ======================================
   VENTANA MINIJUEGO
====================================== */

function openMiniGame(
title,
html
){

    const container =
    document.getElementById(
    "miniGameContainer"
    );

    document.getElementById(
    "miniGameTitle"
    ).textContent =
    title;

    document.getElementById(
    "miniGameContent"
    ).innerHTML =
    html;

    container.style.display =
    "block";

}

function closeMiniGame(){

    document.getElementById(
    "miniGameContainer"
    ).style.display =
    "none";

    document.getElementById(
    "miniGameContent"
    ).innerHTML =
    "";

}

/* ======================================
   REEMPLAZAR HABITACIÓN JUEGOS
====================================== */

const changeRoomBeforeGames =
changeRoom;

changeRoom = function(room){

    changeRoomBeforeGames(
    room
    );

    if(room === "games"){

        roomContent.innerHTML =

        `
        <h2>🎮 Zona de Juegos</h2>

        <br>

        <button onclick="startCoinGame()">
        🪙 Atrapa Monedas
        </button>

        <button onclick="startMemoryGame()">
        🧠 Memoria
        </button>

        <button onclick="startRunnerGame()">
        🏃 Runner
        </button>

        <br><br>

        <p>
        Los minijuegos consumen energía,
        pero otorgan monedas y XP.
        </p>
        `;
    }

};

/* ======================================
   ATRAPA MONEDAS
====================================== */

let coinScore = 0;
let coinInterval;

function startCoinGame(){

    if(!canPlayMiniGame()){

        return;
    }

    nooby.energy -= 20;

    updateUI();

    coinScore = 0;

    openMiniGame(

    "Atrapa Monedas",

    `
    <div
    id="coinField"
    style="
    width:100%;
    height:500px;
    position:relative;
    background:#87ceeb;
    overflow:hidden;
    ">
    </div>

    <h2>
    Monedas:
    <span id="coinScoreText">
    0
    </span>
    </h2>
    `
    );

    const field =
    document.getElementById(
    "coinField"
    );

    function spawnCoin(){

        const coin =
        document.createElement(
        "div"
        );

        coin.textContent =
        "🪙";

        coin.style.position =
        "absolute";

        coin.style.fontSize =
        "45px";

        coin.style.cursor =
        "pointer";

        coin.style.left =
        Math.random()*90+"%";

        coin.style.top =
        Math.random()*85+"%";

        coin.onclick = ()=>{

            coinScore++;

            document.getElementById(
            "coinScoreText"
            ).textContent =
            coinScore;

            coin.remove();

        };

        field.appendChild(
        coin
        );

        setTimeout(()=>{

            if(
                coin.parentNode
            ){

                coin.remove();

            }

        },1500);

    }

    coinInterval =
    setInterval(
    spawnCoin,
    450
    );

    setTimeout(()=>{

        clearInterval(
        coinInterval
        );

        nooby.coins +=
        coinScore;

        gainXP(
        coinScore
        );

        closeMiniGame();

        updateUI();

        showMessage(

        "Ganaste " +
        coinScore +
        " monedas."

        );

    },30000);

}

/* ======================================
   MEMORIA
====================================== */

let memorySelected = [];
let memoryMatches = 0;

function startMemoryGame(){

    if(!canPlayMiniGame()){

        return;
    }

    nooby.energy -= 15;

    updateUI();

    memorySelected = [];
    memoryMatches = 0;

    const icons = [

    "🍎",
    "🍔",
    "🍕",
    "👑",
    "🧪",
    "⚡"

    ];

    let cards =
    [...icons,...icons];

    cards.sort(
    ()=>Math.random()-0.5
    );

    openMiniGame(

    "Memoria",

    `
    <div
    id="memoryBoard"
    style="
    display:grid;
    grid-template-columns:
    repeat(4,1fr);
    gap:10px;
    ">
    </div>
    `
    );

    const board =
    document.getElementById(
    "memoryBoard"
    );

    cards.forEach(icon=>{

        const card =
        document.createElement(
        "button"
        );

        card.textContent =
        "?";

        card.style.height =
        "90px";

        card.style.fontSize =
        "30px";

        card.dataset.icon =
        icon;

        card.onclick =
        ()=>flipCard(card);

        board.appendChild(
        card
        );

    });

}

function flipCard(card){

    if(
        memorySelected.length >= 2
    ){

        return;
    }

    card.textContent =
    card.dataset.icon;

    memorySelected.push(
    card
    );

    if(
        memorySelected.length === 2
    ){

        const a =
        memorySelected[0];

        const b =
        memorySelected[1];

        if(
            a.dataset.icon ===
            b.dataset.icon
        ){

            memoryMatches++;

            memorySelected = [];

            if(
                memoryMatches === 6
            ){

                nooby.coins += 60;

                gainXP(50);

                closeMiniGame();

                updateUI();

                showMessage(
                "Memoria completada."
                );

            }

        }
        else{

            setTimeout(()=>{

                a.textContent =
                "?";

                b.textContent =
                "?";

                memorySelected = [];

            },700);

        }

    }

}

/* ======================================
   RUNNER
====================================== */

let runnerScore = 0;
let runnerTimer;
let obstacleSpawner;

function startRunnerGame(){

    if(!canPlayMiniGame()){

        return;
    }

    nooby.energy -= 25;

    updateUI();

    runnerScore = 0;

    openMiniGame(

    "Runner",

    `
    <div
    id="runnerArea"
    style="
    width:100%;
    height:400px;
    background:#d7f0ff;
    position:relative;
    overflow:hidden;
    border:3px solid black;
    ">

        <div
        id="runnerPlayer"
        style="
        position:absolute;
        bottom:20px;
        left:50px;
        font-size:50px;
        ">
        🟡
        </div>

    </div>

    <h2>
    Distancia:
    <span id="runnerScoreText">
    0
    </span>
    </h2>
    `
    );

    const player =
    document.getElementById(
    "runnerPlayer"
    );

    const area =
    document.getElementById(
    "runnerArea"
    );

    let jumping =
    false;

    document.onkeydown =
    (event)=>{

        if(
            event.code ===
            "Space"
            &&
            !jumping
        ){

            jumping = true;

            let height = 20;

            const up =
            setInterval(()=>{

                height += 10;

                player.style.bottom =
                height+"px";

                if(height >= 170){

                    clearInterval(
                    up
                    );

                    const down =
                    setInterval(()=>{

                        height -= 10;

                        player.style.bottom =
                        height+"px";

                        if(height <= 20){

                            clearInterval(
                            down
                            );

                            jumping =
                            false;

                        }

                    },20);

                }

            },20);

        }

    };

    obstacleSpawner =
    setInterval(()=>{

        createObstacle(
        area,
        player
        );

    },1600);

    runnerTimer =
    setInterval(()=>{

        runnerScore++;

        document.getElementById(
        "runnerScoreText"
        ).textContent =
        runnerScore;

    },1000);

}

function createObstacle(
area,
player
){

    const obstacle =
    document.createElement(
    "div"
    );

    obstacle.textContent =
    "🟥";

    obstacle.style.position =
    "absolute";

    obstacle.style.right =
    "-40px";

    obstacle.style.bottom =
    "20px";

    obstacle.style.fontSize =
    "40px";

    area.appendChild(
    obstacle
    );

    let position =
    -40;

    const move =
    setInterval(()=>{

        position += 8;

        obstacle.style.right =
        position + "px";

        const playerHeight =
        parseInt(
        player.style.bottom
        );

        if(

            position > 700 &&
            position < 780 &&
            playerHeight < 60

        ){

            clearInterval(
            move
            );

            finishRunner();

        }

        if(position > 1100){

            obstacle.remove();

            clearInterval(
            move
            );

        }

    },20);

}

function finishRunner(){

    clearInterval(
    obstacleSpawner
    );

    clearInterval(
    runnerTimer
    );

    document.onkeydown =
    null;

    nooby.coins +=
    runnerScore;

    gainXP(
    runnerScore
    );

    closeMiniGame();

    updateUI();

    showMessage(

    "Runner terminado. +" +
    runnerScore +
    " monedas."

    );

}

/* ======================================
   FINAL PARTE 3B
====================================== */

updateUI();
/* ======================================
   NOOBY DELUXE
   SCRIPT.JS - PARTE 3C
   MISIONES Y LOGROS
====================================== */

/* ======================================
   PROGRESO
====================================== */

const progress = {

    foodsEaten:0,

    bathsTaken:0,

    gamesPlayed:0,

    coinsEarned:0,

    levelUps:0,

    missionsCompleted:0,

    achievementsUnlocked:0

};

/* ======================================
   LOGROS
====================================== */

const achievements = {

    firstMeal:{
        unlocked:false,
        title:"Primer Bocado",
        desc:"Dar de comer a Nooby"
    },

    rich:{
        unlocked:false,
        title:"Pequeño Millonario",
        desc:"Conseguir 1000 monedas"
    },

    gamer:{
        unlocked:false,
        title:"Jugador",
        desc:"Jugar 10 minijuegos"
    },

    cleanMaster:{
        unlocked:false,
        title:"Limpieza Total",
        desc:"Bañar 20 veces a Nooby"
    },

    veteran:{
        unlocked:false,
        title:"Veterano",
        desc:"Llegar al nivel 10"
    }

};

/* ======================================
   MISIONES DIARIAS
====================================== */

let dailyMissions = [];

function generateDailyMissions(){

    dailyMissions = [

    {

        id:"feed",

        title:"Dar comida a Nooby",

        completed:false,

        reward:50

    },

    {

        id:"bath",

        title:"Bañar a Nooby",

        completed:false,

        reward:40

    },

    {

        id:"game",

        title:"Jugar un minijuego",

        completed:false,

        reward:60

    }

    ];

}

generateDailyMissions();

/* ======================================
   PANEL DE OBJETIVOS
====================================== */

function renderMissionPanel(){

    const panel =
    document.getElementById(
    "inventoryItems"
    );

    panel.innerHTML +=

    `
    <div class="itemCard">

        <h3>
        🎯 Misiones Diarias
        </h3>

        <div id="missionsList"></div>

    </div>
    `;

    const list =
    document.getElementById(
    "missionsList"
    );

    dailyMissions.forEach(m=>{

        const div =
        document.createElement(
        "div"
        );

        div.innerHTML =

        `
        ${m.completed ? "✅" : "⬜"}
        ${m.title}
        `;

        list.appendChild(div);

    });

}

/* ======================================
   COMPLETAR MISIÓN
====================================== */

function completeMission(id){

    const mission =
    dailyMissions.find(

    m => m.id === id

    );

    if(
        !mission
    ){

        return;
    }

    if(
        mission.completed
    ){

        return;
    }

    mission.completed =
    true;

    nooby.coins +=
    mission.reward;

    progress.missionsCompleted++;

    showMessage(

    "Misión completada: " +
    mission.title

    );

    renderMissionPanel();

}

/* ======================================
   DESBLOQUEAR LOGRO
====================================== */

function unlockAchievement(id){

    const achievement =
    achievements[id];

    if(
        !achievement
    ){

        return;
    }

    if(
        achievement.unlocked
    ){

        return;
    }

    achievement.unlocked =
    true;

    progress
    .achievementsUnlocked++;

    nooby.coins += 100;

    gainXP(50);

    showMessage(

    "🏆 Logro desbloqueado: " +
    achievement.title

    );

}

/* ======================================
   COMPROBAR LOGROS
====================================== */

function checkAchievements(){

    if(
        progress.foodsEaten >= 1
    ){

        unlockAchievement(
        "firstMeal"
        );

    }

    if(
        nooby.coins >= 1000
    ){

        unlockAchievement(
        "rich"
        );

    }

    if(
        progress.gamesPlayed >= 10
    ){

        unlockAchievement(
        "gamer"
        );

    }

    if(
        progress.bathsTaken >= 20
    ){

        unlockAchievement(
        "cleanMaster"
        );

    }

    if(
        nooby.level >= 10
    ){

        unlockAchievement(
        "veteran"
        );

    }

}

/* ======================================
   RACHA DIARIA
====================================== */

let streak = {

    days:1,

    lastClaim:null

};

function claimDailyReward(){

    const today =
    new Date()
    .toDateString();

    if(
        streak.lastClaim ===
        today
    ){

        showMessage(
        "Ya reclamaste tu recompensa."
        );

        return;
    }

    streak.lastClaim =
    today;

    const reward =

    50 *
    streak.days;

    nooby.coins +=
    reward;

    gainXP(25);

    showMessage(

    "Recompensa diaria: "
    + reward +
    " monedas."

    );

}

/* ======================================
   ESTADÍSTICAS
====================================== */

function renderStatistics(){

    const statsDiv =
    document.createElement(
    "div"
    );

    statsDiv.className =
    "itemCard";

    statsDiv.innerHTML =

    `
    <h3>📊 Estadísticas</h3>

    <p>
    Comidas:
    ${progress.foodsEaten}
    </p>

    <p>
    Baños:
    ${progress.bathsTaken}
    </p>

    <p>
    Juegos:
    ${progress.gamesPlayed}
    </p>

    <p>
    Misiones:
    ${progress.missionsCompleted}
    </p>

    <p>
    Logros:
    ${progress.achievementsUnlocked}
    </p>
    `;

    document
    .getElementById(
    "inventoryItems"
    )
    .appendChild(
    statsDiv
    );

}

/* ======================================
   GANCHOS
====================================== */

const oldBath =
bathNooby;

bathNooby = function(){

    progress.bathsTaken++;

    completeMission(
    "bath"
    );

    oldBath();

};

const oldEat =
eatFood;

eatFood = function(id){

    progress.foodsEaten++;

    completeMission(
    "feed"
    );

    oldEat(id);

};

const oldCoinGame =
startCoinGame;

startCoinGame = function(){

    progress.gamesPlayed++;

    completeMission(
    "game"
    );

    oldCoinGame();

};

const oldMemoryGame =
startMemoryGame;

startMemoryGame = function(){

    progress.gamesPlayed++;

    completeMission(
    "game"
    );

    oldMemoryGame();

};

const oldRunnerGame =
startRunnerGame;

startRunnerGame = function(){

    progress.gamesPlayed++;

    completeMission(
    "game"
    );

    oldRunnerGame();

};

/* ======================================
   MONITOREO
====================================== */

setInterval(()=>{

    checkAchievements();

},5000);

/* ======================================
   GUARDADO EXTRA
====================================== */

const oldSave =
saveGame;

saveGame = function(){

    oldSave();

    localStorage.setItem(

    "noobyExtra",

    JSON.stringify({

        progress,

        achievements,

        streak

    })

    );

};

const oldLoad =
loadGame;

loadGame = function(){

    oldLoad();

    const extra =

    localStorage.getItem(
    "noobyExtra"
    );

    if(!extra){

        return;
    }

    const data =
    JSON.parse(extra);

    Object.assign(
    progress,
    data.progress
    );

    Object.assign(
    achievements,
    data.achievements
    );

    Object.assign(
    streak,
    data.streak
    );

};

/* ======================================
   INICIO PARTE 3C
====================================== */

renderMissionPanel();

renderStatistics();

checkAchievements();

showMessage(
"Nooby Deluxe ."
);