# CodeAlpha Language Translation Tool

A complete internship project for **Task 1: Language Translation Tool**.

## Features

- Enter text in a clean web interface.
- Select source and target languages.
- Auto-detect source language.
- Translate through a translation API.
- Display translated text clearly.
- Copy translated text.
- Text-to-speech for the translated result.
- Responsive design for desktop and mobile.
- Flask backend keeps API communication separate from the browser.

## Project Structure

```text
CodeAlpha_Language_Translation_Tool/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Requirements

- Python 3.10 or newer
- Internet connection
- A translation API endpoint

This project is configured for LibreTranslate. The default endpoint is:

`https://libretranslate.com/translate`

If that public endpoint requires an API key or becomes unavailable, use your own LibreTranslate-compatible endpoint.

## Installation

### 1. Open the project

```bash
cd CodeAlpha_Language_Translation_Tool
```

### 2. Create a virtual environment

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

macOS/Linux:

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Optional API configuration

Windows CMD:

```bash
set LIBRETRANSLATE_API_KEY=YOUR_API_KEY
```

PowerShell:

```powershell
$env:LIBRETRANSLATE_API_KEY="YOUR_API_KEY"
```

To use another compatible endpoint:

Windows CMD:

```bash
set TRANSLATE_API_URL=https://your-server.example/translate
```

PowerShell:

```powershell
$env:TRANSLATE_API_URL="https://your-server.example/translate"
```

### 5. Run

```bash
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

## How It Works

1. The user enters text.
2. The browser sends the text and selected languages to Flask.
3. Flask sends the request to the configured translation API.
4. The API returns the translated text.
5. Flask sends the result back to the browser.
6. JavaScript displays the translation.
7. The user can copy or listen to the translated text.

## Supported Languages in the UI

- Auto Detect
- English
- Tamil
- Hindi
- Telugu
- Malayalam
- Kannada
- French
- German
- Spanish

The actual languages available depend on the configured translation service.

## API Endpoint

The application exposes:

```text
POST /translate
```

Example JSON:

```json
{
  "text": "Vanakkam",
  "source": "ta",
  "target": "en"
}
```

## GitHub Upload

Create a repository named:

```text
CodeAlpha_LanguageTranslationTool
```

Then:

```bash
git init
git add .
git commit -m "Create CodeAlpha Language Translation Tool"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Internship Submission Checklist

- [ ] Test the application locally.
- [ ] Add the project to GitHub.
- [ ] Use the repository name format requested by CodeAlpha.
- [ ] Record a short video explaining the project.
- [ ] Post the project explanation on LinkedIn with the GitHub repository.
- [ ] Submit the project using the CodeAlpha Submission Form.

## Important

Do not commit API keys to GitHub. Use environment variables instead.
