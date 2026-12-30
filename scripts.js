
function showp() {
    var x = document.getElementById("p");
    if (x.type === "password") {
        x.type = "text";
    } else {
        x.type = "password";
    }
}
