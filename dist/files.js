let mammothPromise;
export async function extractText(file) {
  if (/\.txt$/i.test(file.name)) return file.text();
  if (/\.docx$/i.test(file.name)) {
    mammothPromise ||= new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = new URL("./vendor/mammoth.browser.min.js", import.meta.url).href;
      s.onload = () => resolve(window.mammoth);
      s.onerror = () =>
        reject(
          new Error(
            "The Word reader could not load. Please paste your resume text.",
          ),
        );
      document.head.append(s);
    });
    return (
      await (
        await mammothPromise
      ).extractRawText({ arrayBuffer: await file.arrayBuffer() })
    ).value;
  }
  if (/\.pdf$/i.test(file.name)) {
    const pdfjs = await import(new URL("./vendor/pdf.mjs", import.meta.url).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdf.worker.mjs", import.meta.url).href;
    const loadingTask = pdfjs.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      isEvalSupported: false,
      useSystemFonts: true,
    });
    const document = await loadingTask.promise;
    try {
      if (document.numPages > 20)
        throw new Error("Choose a resume with 20 pages or fewer.");
      let text = "";
      for (let n = 1; n <= document.numPages; n++) {
        const page = await document.getPage(n),
          content = await page.getTextContent();
        let lastY = null;
        for (const item of content.items) {
          if (!("str" in item)) continue;
          const y = item.transform[5];
          if (lastY !== null && Math.abs(y - lastY) > 3) text += "\n";
          text += item.str + (item.hasEOL ? "\n" : " ");
          lastY = y;
        }
        text += "\n";
      }
      return text;
    } finally {
      await loadingTask.destroy();
    }
  }
  throw new Error("Choose a PDF, DOCX, or TXT file.");
}
