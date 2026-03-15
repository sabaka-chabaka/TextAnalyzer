const text = document.querySelector('#text');
const symbols = document.querySelector('#symbols'),
    symbolsSpace = document.querySelector('#symbols-space'),
    words = document.querySelector('#words'),
    mostWord = document.querySelector('#most-word'),
    time = document.querySelector('#time');

text.addEventListener('input', () => {
    symbols.textContent = text.value.length;
    symbolsSpace.textContent = text.value.split(' ').length - 1;
    words.textContent = text.value.split(' ').length;
    const wordsarr = text.value.replace(/[.,!?;:()"]/g, "").split(/\s+/);

    const wordFreq = {};
    let maxFreq = 0;
    let mostUsed = "";

    wordsarr.forEach(word => {
        if (word.length > 0) {
            wordFreq[word] = (wordFreq[word] || 0) + 1;

            if (wordFreq[word] > maxFreq) {
                maxFreq = wordFreq[word];
                mostUsed = word;
            }
        }
    });

    mostWord.textContent = mostUsed;
    time.textContent = text.value.length / 200;
});