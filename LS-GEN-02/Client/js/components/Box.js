export class Box {
    constructor() {
        const main = document.createElement('div');
        main.classList.add('box');
        this.main = main;
    }
    render() {
        return this.main;
    }
}
