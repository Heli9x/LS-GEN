import { Box } from '../components/Box.js';
import { Row } from '../components/Row.js';
import { Painter } from '../components/Painter.js';

let grid = [];
let gridSize = 50;
let boardElement = null;
let painter = new Painter("colorPicker");

export const Grid = {
    init(element, size = 50) {
        boardElement = element;
        gridSize = size;
        boardElement.style.setProperty('--grid-size', gridSize);
    },

    draw() {
        grid = [];
        for (let i = 0; i < gridSize; i++) {
            const row = new Row();
            let rowData = [];
            boardElement.appendChild(row.render());
            for (let j = 0; j < gridSize; j++) {
                const pixel = new Box();
                rowData.push(pixel);
                row.appendBox(pixel);
            }
            grid.push(rowData);
        }
    },

    paint(x, y, color) {
        grid[x][y].main.style.backgroundColor = color;
    },

    clear() {
        boardElement.innerHTML = '';
    },

    get size() {
        return gridSize;
    },

    get state() {
        let pixelMatrix = [];
        for(let i = 0; i < grid.length; i++){
            let row = [];
            for(let j = 0; j < grid[0].length; j++){
                row.push([i,j, getComputedStyle(grid[i][j].main).backgroundColor]);
            }
            pixelMatrix.push(row);
        }
        return {grid, pixelMatrix};
    }
};
