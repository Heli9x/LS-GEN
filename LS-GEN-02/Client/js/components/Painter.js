export class Painter{
    constructor(colorControllerId){
        this.main = document.querySelector(`#${colorControllerId}`);
        this.currentColor = this.main.value;
        this.colors = []
    }

    setColor(){
        this.updateColor();
        return this.currentColor;
    }

    updateColor(){
        this.colors.push(this.currentColor);
        this.currentColor = this.main.value;
        if(this.colors.length > 5){
            this.colors.shift();
        }
    }
}