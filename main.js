const mapContainer = document.querySelector(".map-container");
const mapForm = document.querySelector("form#map-options");
const mapSelect = document.querySelector("#map-select");
const dimensionsSpan = document.querySelector(".dimensions-span");
const minesSpan = document.querySelector(".mines-span");

const easyLevel = {
    size: 9,
    mines: 10
}

const mediumLevel = {
    size: 16,
    mines: 30
}

const hardLevel = {
    size: 25,
    mines: 50
}

function createMap(size) {
    mapContainer.innerHTML = "";

    const mapContainerWidth = size * 20;
    mapContainer.style.width = `${mapContainerWidth}px`;
    mapContainer.style.height = `${mapContainerWidth}px`;
    
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            const cell = document.createElement("div");
            cell.style.width = "20px"
            cell.style.height = "20px"
            cell.style.backgroundColor = "lightgrey"
            cell.style.border = "1px solid black"
            mapContainer.appendChild(cell);
        }
    }
}

mapSelect.addEventListener("change", event => {
    event.preventDefault();
    const level = mapSelect.value;
    
    const levels = {
        easy: easyLevel,
        medium: mediumLevel,
        hard: hardLevel,
        default: easyLevel,
    }

    const selectedLevel = levels[level] || levels.default;

    dimensionsSpan.textContent = `${selectedLevel.size}x${selectedLevel.size}`;
    minesSpan.textContent = `${selectedLevel.mines} minas`;
})

document.addEventListener("DOMContentLoaded", event => {
    mapSelect.value = "easy";    
    dimensionsSpan.textContent = `${easyLevel.size}x${easyLevel.size}`;
    minesSpan.textContent = `${easyLevel.mines} minas`;

    mapForm.addEventListener("submit", ev => {
        ev.preventDefault()
        const level = mapSelect.value;
        
        const levels = {
            easy: easyLevel,
            medium: mediumLevel,
            hard: hardLevel,
            default: easyLevel
        }

        const selectedLevel = levels[level] || levels.default;
        createMap(selectedLevel.size);
    })
})