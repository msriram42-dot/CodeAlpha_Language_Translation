const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const source = document.getElementById("source");
const target = document.getElementById("target");
const translateBtn = document.getElementById("translateBtn");
const status = document.getElementById("status");
const counter = document.getElementById("counter");

inputText.addEventListener("input", () => {
    counter.textContent = `${inputText.value.length} / 5000`;
});

document.getElementById("clearBtn").addEventListener("click", () => {
    inputText.value = "";
    outputText.textContent = "Your translation will appear here.";
    status.textContent = "";
    counter.textContent = "0 / 5000";
});

document.getElementById("swapBtn").addEventListener("click", () => {
    if (source.value === "auto") {
        source.value = target.value;
        target.value = "en";
    } else {
        [source.value, target.value] = [target.value, source.value];
    }

    const oldOutput = outputText.textContent;
    if (oldOutput && oldOutput !== "Your translation will appear here.") {
        inputText.value = oldOutput;
        counter.textContent = `${inputText.value.length} / 5000`;
    }
});

translateBtn.addEventListener("click", async () => {
    const text = inputText.value.trim();

    if (!text) {
        status.textContent = "Enter text first";
        inputText.focus();
        return;
    }

    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";
    status.textContent = "Working...";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                text,
                source: source.value,
                target: target.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed.");
        }

        outputText.textContent = data.translatedText;
        status.textContent = "Done";
    } catch (error) {
        outputText.textContent = error.message;
        status.textContent = "Error";
    } finally {
        translateBtn.disabled = false;
        translateBtn.textContent = "Translate";
    }
});

document.getElementById("copyBtn").addEventListener("click", async () => {
    const text = outputText.textContent;
    if (!text || text === "Your translation will appear here.") return;

    await navigator.clipboard.writeText(text);
    status.textContent = "Copied!";
    setTimeout(() => status.textContent = "", 1500);
});

document.getElementById("speakBtn").addEventListener("click", () => {
    const text = outputText.textContent;
    if (!text || text === "Your translation will appear here.") return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = target.value;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
});
