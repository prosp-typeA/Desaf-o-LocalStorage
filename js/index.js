
document.getElementById("buttonText").addEventListener('click', function() {
    const data = document.getElementById("inputText");
    localStorage.setItem("data", data.value.trim());
});