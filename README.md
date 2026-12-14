# Calculator

A simple browser-based calculator with a Flask API. Enter an expression using the on-screen buttons, then submit it to calculate the result.

## Features

- Addition, subtraction, multiplication, and division
- Standard operator precedence (`*` and `/` before `+` and `-`)
- Clear and result displays
- Flask API endpoints for each arithmetic operation
- Divide-by-zero validation

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Calculator page and button layout |
| `styles.css` | Calculator styles |
| `calculator.js` | Display behavior and API requests |
| `app.py` | Flask API server |

## Requirements

- Python 3
- Flask
- Flask-CORS
- A modern web browser

## Run locally

### 1. Install the Python dependencies

From the project directory, create and activate a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

On Windows PowerShell, activate it with:

```powershell
.venv\Scripts\Activate.ps1
```

Then install the dependencies:

```bash
python -m pip install Flask Flask-Cors
```

### 2. Start the API

In the project directory, run:

```bash
python app.py
```

The API listens at `http://127.0.0.1:5001`. Keep this terminal open while using the calculator.

### 3. Serve the calculator page

Open a second terminal in the project directory and run:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Keep both terminals running. Stop either server with `Ctrl+C`.

## Using the calculator

1. Enter digits and operators with the buttons. The expression can include multiple operations, such as `2 + 3 * 4`.
2. Select **Submit** to display the result.
3. Select **Clear** to clear the expression and result.

Multiplication and division are evaluated before addition and subtraction. Operations with equal precedence are evaluated from left to right.

## API endpoints

Each endpoint accepts a JSON `POST` body with numeric `first` and `second` values and returns the result as text.

| Method | Endpoint | Operation |
| --- | --- | --- |
| `POST` | `/api/sumdigits` | Addition |
| `POST` | `/api/subtractdigits` | Subtraction |
| `POST` | `/api/multiplydigits` | Multiplication |
| `POST` | `/api/dividedigits` | Division |

Example:

```bash
curl -X POST http://127.0.0.1:5001/api/sumdigits \
  -H "Content-Type: application/json" \
  -d '{"first": 10, "second": 5}'
```

The response is `15.0`. Division by zero returns HTTP `400` with an error message.

## Troubleshooting

- **The page does not load or look styled:** Make sure the frontend server is running and open `http://localhost:8000`.
- **Calculations show an error:** Confirm the Flask API is running at `http://127.0.0.1:5001`, then check the browser console and API terminal for details.
- **A port is already in use:** Stop the other process using port `8000` or `5001`, or update the server port and the `API_BASE_URL` in `calculator.js` to match.

## Local files and secrets

The `.gitignore` excludes the local virtual environment, `.env` files, and Python cache files. Do not commit credentials or secrets.
