function replaceAll() {
    const input = document.getElementById("stringInput").value;
    const output = input.trim().replace(/ /g, "");
    document.getElementById("result").innerHTML = output;
}
