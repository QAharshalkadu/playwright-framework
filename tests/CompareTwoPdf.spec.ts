import comparePdf from 'compare-pdf';
const { expect } = require('chai');

async function compareTwoPDFs(file1: string, file2: string) {
  const comparer = new comparePdf();

  let result = await comparer
    .actualPdfFile(file1)
    .baselinePdfFile(file2)
    .compare('byImage'); // compare by image mode

  if (result.status === 'passed') {
    console.log(`${file1} and ${file2} are the same.`);
  } else {
    console.log(`${file1} and ${file2} differ.`);
    console.log('Details:', result.details);
  }
}

// Usage example — escape backslashes in Windows paths or use forward slashes
compareTwoPDFs('D:\\My_Learning_Project\\Fileuploads\\pdffile_1.pdf', 'D:\\My_Learning_Project\\Fileuploads\\pdffile_2.pdf')
  .catch(err => {
    console.error('Error comparing PDFs:', err);
  });
