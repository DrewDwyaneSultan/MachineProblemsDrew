function replaceWord() {
    const sentence = document.getElementById("sentenceInput").value;
    const word = document.getElementById("wordInput").value;
    const replaceWord = document.getElementById("replaceInput").value;
    
    if (sentence.includes(word)) {
        const newSentence = sentence.replace(word, replaceWord);
        document.getElementById("result").innerHTML = newSentence;
    } else {
        document.getElementById("result").innerHTML = sentence;
    }
}
