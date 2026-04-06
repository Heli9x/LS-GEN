export const ImageParser = {
    /**
     * Converts an image URL/File to our pixel coordinate format
     * @param {string} src - The path or URL to the image
     * @param {number} targetSize - Usually your grid_size (100)
     * @returns {Promise} - Resolves with the [[[x, y, color]]] array
     */
    parse: function(src, targetSize) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "Anonymous"; // Prevents CORS issues for web images
            img.src = src;

            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                // Set canvas to your grid dimensions
                canvas.width = targetSize;
                canvas.height = targetSize;

                // Draw and resize image to the grid
                ctx.drawImage(img, 0, 0, targetSize, targetSize);

                // Get the raw RGBA data
                const imgData = ctx.getImageData(0, 0, targetSize, targetSize).data;
                const coordinateMap = [];

                for (let y = 0; y < targetSize; y++) {
                    for (let x = 0; x < targetSize; x++) {
                        // imgData is a flat array [r, g, b, a, r, g, b, a...]
                        const index = (y * targetSize + x) * 4;
                        const r = imgData[index];
                        const g = imgData[index + 1];
                        const b = imgData[index + 2];
                        const a = imgData[index + 3];

                        if (a > 10) {
                            const hex = this.rgbToHex(r, g, b);
                            coordinateMap.push([x, y, hex]);
                        }
                    }
                }
                resolve([coordinateMap]);
            };
            img.onerror = reject;
        });
    },

    rgbToHex: (r, g, b) => "#" + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }).join("")
};