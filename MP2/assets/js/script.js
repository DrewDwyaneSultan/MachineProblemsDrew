function searchWord() {
    const sentence = document.getElementById("sentenceInput").value;
    const word = document.getElementById("wordInput").value;
    
    if (sentence.includes(word)) {
        document.getElementById("result").innerHTML = "Found";
    } else {
        document.getElementById("result").innerHTML = "Not Found";
    }
    
}
