      async function converter() {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF();
      const files = document.getElementById("fileInput").files;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const ext = file.name.split('.').pop().toLowerCase();

        if (ext === "jpg" || ext === "jpeg" || ext === "png") {
          // Converter imagem em PDF
          const imgData = await toBase64(file);
          pdf.addImage(imgData, 'JPEG', 15, 40, 180, 160);

        } else if (ext === "docx") {
          // Converter DOCX em PDF (texto simples)
          const arrayBuffer = await file.arrayBuffer();
          const result = await window.mammoth.extractRawText({arrayBuffer});
          pdf.text(result.value, 10, 10);

        } else if (ext === "xlsx") {
          // Converter Excel em PDF (texto/tabela simples)
          const data = await file.arrayBuffer();
          const workbook = XLSX.read(data, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const sheet = XLSX.utils.sheet_to_csv(workbook.Sheets[sheetName]);
          pdf.text(sheet, 10, 10);

        } else {
          alert("Formato não suportado: " + ext);
        }

        if (i < files.length - 1) pdf.addPage();
      }

      pdf.save("convertido.pdf");
    }

    // Função auxiliar para imagens
    function toBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
  