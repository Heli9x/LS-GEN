import { Components } from "./library.js";
import { Creator } from "./creator.js";
import { Renderer } from "./renderer.js";
import { Grid } from "./core/Grid.js";
import { Painter } from "./components/Painter.js";

const grid_size = prompt("enter grid size - max(100): ");
Grid.init(document.querySelector("#board"), grid_size);
Grid.draw();


const sidebarComs = new Components();
const creator = new Creator(grid_size);
const renderer = new Renderer(Grid);
sidebarComs.displayComponents();
setTimeout(() => renderer.updateComs(), 100);
