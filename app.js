function renderLabel() {
  const text = document.getElementById("text").value;
  const barcode = document.getElementById("barcode").value;

  const label = document.getElementById("label");

  label.innerHTML = `
    <div>${text}</div>
    <div class="barcode">*${barcode}*</div>
  `;
}
