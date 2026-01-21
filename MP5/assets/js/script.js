function emailCheck() {
    const email = document.getElementById("emailInput").value;
    
    if (email.includes("@")) {
        document.getElementById("result").innerHTML = "Valid";
    } else {
        document.getElementById("result").innerHTML = "Invalid";
    }
}
