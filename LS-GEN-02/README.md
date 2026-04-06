# LS-GEN: Integrated Pixel Art Generation System

LS-GEN is a comprehensive pixel art creation and generation system consisting of three integrated components: a web-based client editor, a Flask server backend, and Python image generation scripts. This system allows users to create pixel art through an intuitive web interface, store components on the server, and generate high-quality images using automated scripts.

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Web Client    │───▶│   Flask Server  │───▶│  PixelGen Scripts│
│   (HTML/JS)     │    │   (main.py)     │    │   (Python)       │
│                 │    │                 │    │                 │
│ • Pixel Editor  │    │ • API Endpoints │    │ • Image Gen      │
│ • Component UI  │    │ • Data Storage  │    │ • Multiple Res   │
│ • Real-time     │    │ • PixelJet Int  │    │ • Batch Process  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Components

### 1. Web Client (`Client/`)
A browser-based pixel art editor built with vanilla JavaScript and HTML5 Canvas.

**Features:**
- Interactive pixel painting with color picker
- Component-based design system
- Image upload and processing
- Real-time canvas rendering
- Component management interface

**Key Files:**
- `index.html`: Main application interface
- `js/app.js`: Application logic and state management
- `js/creator.js`: Component creation tools
- `js/renderer.js`: Canvas rendering engine
- `js/components/`: Reusable UI components

### 2. Flask Server (`Server/`)
RESTful API server handling data persistence and external integrations.

**Features:**
- Component CRUD operations
- JSON data storage
- PixelJet service integration for object detection
- CORS-enabled for web client communication
- File-based storage system

**Key Files:**
- `main.py`: Flask application with API endpoints
- `data/`: JSON component storage directory

### 3. PixelGen Scripts
Standalone Python scripts for converting JSON pixel data to PNG images.

**Features:**
- Multiple resolution output (64px, 200px, 512px)
- Batch processing of all JSON files
- Automatic directory structure creation
- Enhanced error handling and logging

**Scripts:**
- `pixelGen.py`: Original implementation
- `pixelGenV.py`: Improved "Vibe Coded" version

## Integration Workflow

1. **Create Art**: User designs pixel art in the web client
2. **Save Components**: Client sends pixel data to server via API
3. **Store Data**: Server saves data as JSON files in `data/` directory
4. **Generate Images**: Run PixelGen scripts to convert JSON to PNG images
5. **Output**: Images saved in `cc0/` directory with multiple resolutions

## Setup and Installation

### Prerequisites
- Python 3.x
- Node.js (for serving client, optional)
- PIL (Pillow) for image generation

### 1. Clone and Setup
```bash
git clone <repository-url>
cd LS-GEN-02
```

### 2. Server Setup
```bash
cd Server
# Virtual environment already configured
source server/bin/activate
pip install -r requirements.txt  # If needed
```

### 3. Client Setup
```bash
cd Client
# Serve with any static server or open index.html directly
python -m http.server 8000  # Example
```

### 4. PixelGen Setup
```bash
# From project root
pip install pillow
```

## Usage Guide

### Complete Workflow

1. **Start the Server:**
   ```bash
   cd Server
   python main.py
   ```
   Server runs on `http://127.0.0.1:5000`

2. **Open the Client:**
   Open `Client/index.html` in a web browser or serve it on port 8000

3. **Create Pixel Art:**
   - Use the color picker to select colors
   - Paint on the canvas
   - Enter a component name
   - Click "Save" to store the component

4. **Generate Images:**
   ```bash
   python pixelGenV.py
   ```
   Images will be created in `cc0/{component_name}/` directories

### API Usage

The server provides REST endpoints for programmatic access:

```bash
# List components
curl http://127.0.0.1:5000/listComponents

# Get a component
curl "http://127.0.0.1:5000/getComponent?name=my_component"

# Create component (via POST with JSON data)
```

## Data Flow

1. **Client → Server**: Pixel coordinates and colors sent as JSON arrays
2. **Server Storage**: Data saved as `[[[x,y,"hex"], ...]]` format
3. **Server → PixelGen**: JSON files read by generation scripts
4. **PixelGen Output**: PNG images at multiple resolutions

## File Formats

### Component JSON Format
```json
{
  "name": "component_name",
  "data": [
    [[0, 0, "#FF0000"], [1, 0, "#00FF00"]],
    [[0, 1, "#0000FF"], [1, 1, "#FFFF00"]]
  ]
}
```

### Generated Image Structure
```
cc0/
├── component_name/
│   ├── component_name_64px.png
│   ├── component_name_200px.png
│   └── component_name_512px.png
```

## Advanced Features

### PixelJet Integration
The server integrates with an external PixelJet service for advanced image processing:
- Object detection in pixel data
- Automatic component segmentation
- Enhanced data validation

### Batch Processing
PixelGen scripts automatically process all JSON files in the `data/` directory, making it easy to generate images for multiple components simultaneously.

### Multiple Resolutions
Generated images are available in standard resolutions for different use cases:
- 64px: Icons and thumbnails
- 200px: Web display
- 512px: High-resolution output

## Development

### Adding New Components
1. Create new component classes in `Client/js/components/`
2. Register them in `app.js`
3. Add corresponding API endpoints in `main.py` if needed

### Extending PixelGen
- Modify `pixelGenV.py` for custom processing logic
- Add new resolution options
- Implement additional image formats

### Server Extensions
- Add authentication middleware
- Implement database storage instead of files
- Add image upload/download endpoints

## Troubleshooting

### Common Issues
- **CORS Errors**: Ensure server is running and CORS is enabled
- **Missing Images**: Check that PixelGen scripts have access to `data/` directory
- **Component Not Found**: Verify component name matches saved file

### Debug Mode
Run server with debug enabled for detailed error logs:
```bash
cd Server
python main.py
```

## Future Enhancements

- User authentication and component sharing
- Real-time collaborative editing
- Advanced image filters and effects
- Export to additional formats (SVG, GIF)
- Mobile-responsive client interface

## License

[Add appropriate license information]

## Contributing

[Add contribution guidelines]</content>
<parameter name="filePath">/home/heli9x/Documents/Programming/Projects/LS-GEN/LS-GEN-02/README.md