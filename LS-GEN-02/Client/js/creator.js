import { ComponentAPI } from "./api/ComponentAPI.js";
import { ImageParser } from "./components/ImageParser.js";
import { Grid } from "./core/Grid.js";

export class Creator{
    constructor(gridSize){
        this.button = document.querySelector("#processBtn");
        this.button.addEventListener("click", async () =>{
            this.saveImage(Grid.state.pixelMatrix);
        })
        this.size = gridSize;
    }

    async saveImage(pixelMatrix){
        const imageName = document.querySelector("#componentName").value;
        try{
            await ComponentAPI.saveImage(imageName, pixelMatrix);
        }
        catch(err){
            console.log("Error: "+ err.message);
        }
    }

    async createImageMap(){
        const fileInput = document.querySelector('#imageInput');
        const nameInput = document.querySelector('#componentName');
        nameInput.value = fileInput.files[0].name;
        console.log(fileInput.files, nameInput.value);
        if (!fileInput.files[0] || !nameInput.value) {
            alert("Please select a file and enter a name.");
            return;
        }

        const url = URL.createObjectURL(fileInput.files[0]);

        try {
            const pixelData = await ImageParser.parse(url, this.size);
            await ComponentAPI.upload(nameInput.value, pixelData);
            //status.innerText = `Success: Component ${nameInput.value} saved!`;
            URL.revokeObjectURL(url);
        } catch (err) {
            console.log("Error: " + err.message)
        }
    }
}