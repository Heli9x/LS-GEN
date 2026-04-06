from flask import Flask, request, jsonify, send_from_directory
import json
from flask_cors import CORS
from pathlib import Path
import os
import requests

app = Flask(__name__)
PIXELJET_URL = "http://127.0.0.1:5502/slice"
CORS(app)

# Ensure the data directory exists
DATA_DIR = Path("./data")
DATA_DIR.mkdir(exist_ok=True)

@app.post("/createImage")
def create_image():
    client_data = request.get_json()
    if client_data["data"]:
        save_component({"name": client_data["name"], "data": client_data["data"]})
        return jsonify({"msg": "succesfully saved"})
    
    return jsonify({"msg": "something went wrong"})
    

@app.post("/createComponent")
def create_component():
    client_data = request.get_json() # The [[[x,y,hex]]] from browser
    base_name = client_data.get("name", "unnamed")

    if client_data["data"]:
        objects = requests.post(PIXELJET_URL, json={"data":client_data["data"]})
        objects_data, objects_status = objects.json(), objects.status_code
        print(type(objects_data), len(objects_data["objects"]))
        if len(objects_data) < 2:
            save_component({"name": base_name, "data": client_data["data"]})
        else:
            pass

    return jsonify({"data": "success"})

@app.get("/getComponent") # Changed to GET for easier browser testing
def get_component():
    name = request.args.get("name")
    file_path = DATA_DIR / f"{name}.json"
    
    # Check if name was provided AND if file exists
    if not name or not file_path.exists():
        return jsonify({"error": "Component not found"}), 404

    # send_from_directory(directory, filename)
    return send_from_directory(DATA_DIR, f"{name}.json")

def save_component(data):
    file_path = DATA_DIR / f"{data['name']}.json"
    with open(file_path, "w") as com:
        json.dump(data["data"], com)

@app.get("/listComponents")
def list_components():
    # List all .json files in the data directory
    files = [f.replace(".json", "") for f in os.listdir("./data") if f.endswith(".json")]
    return jsonify({"components": files})
    
if __name__ == "__main__":
    app.run(debug=True)