const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const fileList = document.getElementById("fileList");
const questionBox = document.getElementById("questionBox");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

uploadBtn.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files);
});

dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
});

function handleFiles(files) {
    for (let file of files) {
        let li = document.createElement("li");
        li.textContent = file.name + " (" + (file.size / 1024).toFixed(2) + " KB)";
        fileList.appendChild(li);
    }
    questionBox.style.display = "block";
}

yesBtn.addEventListener("click", () => {
    fileInput.value = "";
    questionBox.style.display = "none";
});

noBtn.addEventListener("click", () => {
    dropArea.style.pointerEvents = "none";
    dropArea.style.opacity = "0.5";
    questionBox.innerHTML = "<p>Upload session finished.</p>";
});
