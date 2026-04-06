import { ComponentAPI } from "./api/ComponentAPI.js";
import { PixelProcessor } from "./core/PixelProcessor.js";
import { Painter } from "./components/Painter.js";

export class Renderer{
    constructor(grid){
        this.grid = grid;
        this.coms = [];
        this.updateComs();
    }

    drawBoard(){
        this.grid.draw();
    }
    drawOnBoard(pixelData){
        PixelProcessor.processImageSync(pixelData);
    }
    updateComs(){
        this.coms = document.querySelectorAll(".com");
        this.coms.forEach(com =>{
            com.addEventListener("click", async ()=>{
                console.log();
                const data = await ComponentAPI.load(com.innerHTML);
                this.drawOnBoard(data);
            })
        })
    }
}


const painter = new Painter("colorPicker");

document.addEventListener("click", (e)=>{
    if (e.target.classList.contains("box")){
        e.target.style.backgroundColor = painter.setColor();
        e.target.dataset.original = e.target.style.backgroundColor;
    }
})


document.addEventListener("mouseover", (e)=>{
    if (e.target.classList.contains("box")){
        e.target.dataset.original = e.target.style.backgroundColor;
        e.target.style.backgroundColor = painter.setColor();
    }
})

document.addEventListener("mouseout", (e)=>{
    if (e.target.classList.contains("box") && e.target.dataset.original != "undefined"){
        e.target.style.backgroundColor = e.target.dataset.original;
        delete e.target.dataset.original;
    }
})