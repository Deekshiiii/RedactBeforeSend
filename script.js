let savedData = {};

function redactText() {

    let text = document.getElementById("inputText").value;

    savedData = {};

    let count = 0;

    const patterns = [
        {
            type: "EMAIL",
            regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g
        },
        {
            type: "PHONE",
            regex: /\b\d{10}\b/g
        }
    ];

    patterns.forEach(pattern => {

        text = text.replace(pattern.regex, match => {

            count++;

            let placeholder = `[${pattern.type}_${count}]`;

            savedData[placeholder] = match;

            return placeholder;

        });

    });

    document.getElementById("outputText").value = text;

    let score = count > 0 ? 100 : 0;

    document.getElementById("privacyScore").innerText =
        "Sensitive Items Detected: " + count +
        " | Demo Protection Score: " + score + "%";

}

function restoreText() {

    let text = document.getElementById("outputText").value;

    for (let key in savedData) {

        text = text.replaceAll(key, savedData[key]);

    }

    document.getElementById("outputText").value = text;

}