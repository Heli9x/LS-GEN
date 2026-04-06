import { ComponentAPI } from "./api/ComponentAPI.js";
export class Components{
    constructor(){
        this.main = document.querySelector("#coms");
    }

    async displayComponents(){
        this.main.innerHTML = "";
        let data = await ComponentAPI.list();
        console.log(data);
        let i = 0;
        if (data){
            data.forEach(name => {
                let com = document.createElement("div");
                com.classList.add(`com`);
                com.id = `com${i}`;
                com.innerHTML = name;
                this.main.appendChild(com);
            });
        }
    }
}