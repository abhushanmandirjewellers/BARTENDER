function printLabel() {
  const text = document.getElementById("text").value;
  const barcode = document.getElementById("barcode").value;

  const win = window.open("", "", "width=800,height=600");

  win.document.write(`
  <html>
  <head>
    <style>
      @page {
        size: 76mm 25mm; /* 2 labels side by side */
        margin: 0;
      }

      body {
        margin: 0;
        display: flex;
        flex-direction: row;
      }

      .label {
        width: 38mm;
        height: 25mm;
        box-sizing: border-box;
        border: 1px solid #000;
        padding: 2mm;
        font-family: Arial;
        overflow: hidden;
      }

      .text {
        font-size: 10pt;
      }

      .barcode {
        margin-top: 2mm;
        font-size: 18pt;
        font-family: monospace;
      }
    </style>
  </head>

  <body onload="window.print(); window.close();">

    <div class="label">
      <div class="text">${text}</div>
      <div class="barcode">*${barcode}*</div>
    </div>

    <div class="label">
      <div class="text">${text}</div>
      <div class="barcode">*${barcode}*</div>
    </div>

  </body>
  </html>
  `);

  win.document.close();
}
