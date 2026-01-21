function countCharacters() {
    const input = document.getElementById("stringInput").value;
    const count = input.trim().length;
    document.getElementById("result").innerHTML = count;
}
