# LS-GEN Server (main.py)

This Flask-based server serves as the backend for the LS-GEN pixel art generation system. It handles client requests for creating, storing, and retrieving pixel art components, and integrates with external services for advanced image processing.

## Overview

The server provides RESTful API endpoints to manage pixel art data stored as JSON files. It acts as an intermediary between the client-side pixel art editor and image generation tools like the PixelGen scripts.

## Features

- **Component Management**: Save, retrieve, and list pixel art components
- **Image Creation**: Process pixel data and save as reusable components
- **External Integration**: Connects to PixelJet service for advanced object detection and processing
- **CORS Support**: Enables cross-origin requests from the client application
- **File-based Storage**: Stores component data as JSON files in the `data/` directory

## API Endpoints

### POST /createImage
Creates a new image component from pixel data.

**Request Body:**
```json
{
  "name": "component_name",
  "data": [[[x1, y1, "hex_color"], [x2, y2, "hex_color"], ...]]
}
```

**Response:**
```json
{"msg": "successfully saved"}
```

### POST /createComponent
Creates a component with optional PixelJet processing for object detection.

**Request Body:**
```json
{
  "name": "component_name",
  "data": [[[x1, y1, "hex_color"], [x2, y2, "hex_color"], ...]]
}
```

**Response:**
```json
{"data": "success"}
```

### GET /getComponent
Retrieves a component by name.

**Query Parameters:**
- `name`: The component name

**Response:**
Returns the JSON data for the component or 404 if not found.

### GET /listComponents
Lists all available components.

**Response:**
```json
{"components": ["component1", "component2", ...]}
```

## Integration with PixelGen

The server stores pixel data in JSON format that is compatible with the PixelGen scripts. To generate images from saved components:

1. Ensure PixelGen scripts are available (see PixelGen README)
2. Run PixelGen on the JSON files in the `data/` directory:
   ```bash
   python pixelGenV.py
   ```
3. Images will be generated in the `cc0/` directory structure

## Setup and Usage

1. **Environment Setup:**
   ```bash
   cd Server
   source server/bin/activate  # Activate virtual environment
   ```

2. **Dependencies:**
   - Flask
   - Flask-CORS
   - requests

3. **Running the Server:**
   ```bash
   python main.py
   ```
   Server runs on `http://127.0.0.1:5000` in debug mode.

4. **Directory Structure:**
   ```
   Server/
   ├── main.py
   ├── data/          # Component storage
   └── server/        # Virtual environment
   ```

## Configuration

- **PIXELJET_URL**: URL for external PixelJet service (default: `http://127.0.0.1:5502/slice`)
- **DATA_DIR**: Directory for component storage (default: `./data`)

## Error Handling

- Returns appropriate HTTP status codes (404 for missing components)
- JSON responses include error messages for failed operations
- Debug mode provides detailed error information

## Security Notes

- Currently runs in debug mode - disable for production
- No authentication implemented
- CORS enabled for development - restrict origins in production</content>
<parameter name="filePath">/home/heli9x/Documents/Programming/Projects/LS-GEN/LS-GEN-02/Server/README.md