const { PDFParser } = require('pdf-parse');
const fs = require('node:fs/promises');


async function parsePDF(pdfPath) {
    const pdfParser = new PDFParser();
    try {
        const dataBuffer = await fs.readFile(pdfPath);
        const data = await pdfParser.parseBuffer(dataBuffer);
        console.log('PDF Text:', data.text);
    } catch (error) {
        console.error('Error parsing PDF:', error);
    }
}
// Replace with the actual path to your PDF file

parsePDF(pdfPath);
