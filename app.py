from flask import Flask, render_template, request, jsonify
import requests
import os

app = Flask(__name__)

# You can change this to your own LibreTranslate instance if needed.
TRANSLATE_API_URL = os.getenv(
    "TRANSLATE_API_URL",
    "https://libretranslate.com/translate"
)

@app.route("/")
def index():
    return render_template("index.html")

@app.post("/translate")
def translate():
    data = request.get_json(silent=True) or {}
    text = (data.get("text") or "").strip()
    source = data.get("source", "auto")
    target = data.get("target", "en")

    if not text:
        return jsonify({"error": "Please enter some text."}), 400

    if source == target and source != "auto":
        return jsonify({"translatedText": text})

    payload = {
        "q": text,
        "source": source,
        "target": target,
        "format": "text"
    }

    api_key = os.getenv("LIBRETRANSLATE_API_KEY")
    if api_key:
        payload["api_key"] = api_key

    try:
        response = requests.post(TRANSLATE_API_URL, json=payload, timeout=30)
        response.raise_for_status()
        result = response.json()
        translated = result.get("translatedText")

        if not translated:
            return jsonify({"error": "The translation service returned no translated text."}), 502

        return jsonify({"translatedText": translated})

    except requests.RequestException as exc:
        return jsonify({
            "error": "Translation service is unavailable. Check your internet connection or API configuration.",
            "details": str(exc)
        }), 502


if __name__ == "__main__":
    app.run(debug=True)
