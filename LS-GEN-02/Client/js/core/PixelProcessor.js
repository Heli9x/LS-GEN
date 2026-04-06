import { Grid } from './Grid.js';

export const PixelProcessor = {
    processImage(image, defaultColor = null) {
        for (let i = 0; i < image.length; i++) {
            for (let j = 0; j < image[i].length; j++) {
                setTimeout(() => {
                    const pixel = image[i][j];
                    Grid.paint(pixel[0], pixel[1], defaultColor ? defaultColor : pixel[2]);
                }, 1 * j);
            }
        }
    },

    processImageSync(image, defaultColor = null) {
        for (let i = 0; i < image.length; i++) {
            for (let j = 0; j < image[i].length; j++) {
                const pixel = image[i][j];
                Grid.paint(pixel[0], pixel[1], defaultColor ? defaultColor : pixel[2]);
            }
        }
    },

    moveImage(imagePackage, direction) {
        const offset = {
            "left": [-1, 0],
            "right": [1, 0],
            "up": [0, -1],
            "down": [0, 1]
        };

        let moveX = offset[direction][0];
        let moveY = offset[direction][1];

        const updatedPackage = imagePackage.map(layer => {
            return layer.map(pixel => [
                pixel[0] + moveX,
                pixel[1] + moveY,
                pixel[2]
            ]);
        });

        return updatedPackage;
    }
};
