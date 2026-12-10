const qrcode = document.getElementById("qrcode");
let currentqr;

function makeQR() {
    const text = document.getElementById("text").value.trim() || " ";
    const size = parseInt(document.getElementById("size").value);
    const fg = document.getElementById("fgColor").value;
    const bg = document.getElementById("bgColor").value;

    qrcode.innerHTML = "";
    currentqr = new QRCode(qrcode, {
        text: text,
        width: size,
        height: size,
        colorDark: fg,
        colorLight: bg,
        correctLevel: QRCode.CorrectLevel.H
    });
}

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", makeQR);
});

document.getElementById("downloadBtn").addEventListener("click", () => {
    const canvas = qrcode.querySelector("canvas");
    const img = qrcode.querySelector("img");
    let imageURL;

    if (canvas) {
        imageURL = canvas.toDataURL("image/png");
    }
    else if (img) {
        imageURL = img.src;
    }
    if (imageURL) {
        const link = document.createElement("a");
        link.href = imageURL;
        link.download = "qr-code.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
});

makeQR();