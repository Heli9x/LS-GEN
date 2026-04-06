import { Box } from './Box.js';

export class Row {
    constructor() {
        const main = document.createElement('div');
        main.classList.add('row');
        this.main = main;
    }
    appendBox(box) {
        this.main.appendChild(box.render());
    }

    render() {
        return this.main;
    }
}
