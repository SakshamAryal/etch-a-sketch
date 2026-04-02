const container = document.querySelector(".container"); 

function canvas(value = 16){
    container.innerHTML = ""
    for(let i = 0; i < value; i++){
        const row = document.createElement('div');
        row.style.display = 'flex';
        for(let j = 0; j < value; j++){
            const grid = document.createElement('div');
            grid.style.width = 788/value+"px";
            grid.style.height = 788/value+"px";
            grid.style.opacity = "0"
            grid.addEventListener("mouseover", () => color(grid, grid.style.opacity));
            row.appendChild(grid);
        }
        container.appendChild(row);
    }
}
canvas()
const reset = document.querySelector(".reset");
reset.addEventListener("click", () => newCanvas())

function color(div, opacity){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    div.style.opacity = Math.min(parseFloat(opacity) + 0.1, 1);
    div.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function newCanvas(message = "Please enter a number between 1-100."){
    let value = parseInt(prompt(message, "16"))
    if (isNaN(value) || (value > 100) || (value <= 0)){
        newCanvas()
    }
    canvas(value)
}
