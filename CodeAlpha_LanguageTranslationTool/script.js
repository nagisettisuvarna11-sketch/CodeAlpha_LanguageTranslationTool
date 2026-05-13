async function translateText() {

    const inputText =
        document.getElementById("inputText").value;

    const sourceLang =
        document.getElementById("sourceLang").value;

    const targetLang =
        document.getElementById("targetLang").value;

    if (inputText.trim() === "") {

        alert("Please enter text");

        return;
    }

    try {

        const url =
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(inputText)}`;

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("outputText").value =
            data[0][0][0];

    }

    catch (error) {

        console.log(error);

        alert("Translation Failed!");
    }
}

function copyText() {

    const output =
        document.getElementById("outputText").value;

    navigator.clipboard.writeText(output);

    alert("Copied Successfully!");
}

function swapLanguages() {

    let source =
        document.getElementById("sourceLang");

    let target =
        document.getElementById("targetLang");

    let temp = source.value;

    source.value = target.value;

    target.value = temp;
}
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");
}