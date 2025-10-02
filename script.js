function generateQRCode() {
  const qrText = document.getElementById("qrText").value.trim();
  const qrImage = document.getElementById("qrImage");
  const downloadBtn = document.getElementById("downloadBtn");

  if (qrText === "") {
    alert("Please enter some text or URL!");
    return;
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrText)}`;
  
  qrImage.src = qrUrl;
  qrImage.onload = () => {
    downloadBtn.href = qrUrl;
    downloadBtn.style.display = "inline-block";
  };
}
