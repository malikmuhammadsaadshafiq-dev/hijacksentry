import PDFDocument from 'pdfkit';
import { CeaseAndDesistInput } from '@/lib/types';
import { validateStateCode } from '@/lib/utils';

interface LegalTemplate {
  header: string;
  body: string;
  jurisdiction: string;
}

const STATE_TEMPLATES: Record<string, LegalTemplate> = {
  'CA': {
    header: 'DEMAND TO CEASE AND DESIST - CALIFORNIA',
    jurisdiction: 'State of California',
    body: `Pursuant to California Business and Professions Code Section 17200 et seq. and California Civil Code Section 3344, you are hereby notified that your unauthorized commercial use of our client's intellectual property constitutes unfair competition and misappropriation of likeness.`,
  },
  'NY': {
    header: 'CEASE AND DESIST NOTICE - NEW YORK',
    jurisdiction: 'State of New York',
    body: `Under New York General Business Law Section 349 and New York Civil Practice Law, your activities constitute deceptive acts and false advertising that damage our client's commercial interests.`,
  },
  'TX': {
    header: 'CEASE AND DESIST DEMAND - TEXAS',
    jurisdiction: 'State of Texas',
    body: `Pursuant to Texas Business and Commerce Code Chapter 16 and common law trademark protections, your unauthorized distribution of goods bearing our client's marks violates Texas state law.`,
  },
  'DEFAULT': {
    header: 'CEASE AND DESIST DEMAND',
    jurisdiction: 'United States Federal Jurisdiction',
    body: `Pursuant to the Lanham Act (15 U.S.C. § 1051 et seq.) and applicable state laws regarding trademark infringement, unfair competition, and deceptive trade practices.`,
  },
};

export class PDFGeneratorService {
  async generateCeaseAndDesist(
    input: CeaseAndDesistInput
  ): Promise<{ buffer: Buffer; documentId: string }> {
    const { sellerInfo, violationDetails, legalConfig } = input;
    
    if (!validateStateCode(legalConfig.state)) {
      throw new Error(`Invalid state code: ${legalConfig.state}`);
    }
    
    const template = STATE_TEMPLATES[legalConfig.state] || STATE_TEMPLATES['DEFAULT'];
    const documentId = `CAD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const doc = new PDFDocument();
    const chunks: Buffer[] = [];
    
    doc.on('data', (chunk) => chunks.push(chunk));
    
    return new Promise((resolve, reject) => {
      doc.on('end', () => {
        const buffer = Buffer.concat(chunks);
        resolve({ buffer, documentId });
      });
      
      doc.on('error', reject);
      
      doc.fontSize(20).text(template.header, { align: 'center' });
      doc.moveDown();
      
      doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
      doc.text(`Document ID: ${documentId}`, { align: 'right' });
      doc.moveDown(2);
      
      doc.fontSize(12).text(`TO: ${sellerInfo.sellerName}`);
      if (sellerInfo.address) {
        doc.text(sellerInfo.address);
      }
      doc.moveDown();
      
      doc.fontSize(12).text(`RE: Unauthorized Sale of ${violationDetails.productName}`, { underline: true });
      doc.text(`ASIN: ${violationDetails.asin}`);
      doc.text(`Violation Type: ${violationDetails.infringementType}`);
      doc.moveDown();
      
      doc.fontSize(11).text(template.body);
      doc.moveDown();
      
      doc.fontSize(12).text('SPECIFIC ALLEGATIONS:', { bold: true });
      doc.fontSize(11).text(
        `Our client, ${legalConfig.brandOwner}, is the exclusive owner of all rights in the ${legalConfig.brandName} brand. ` +
        `Investigation has revealed that you are offering for sale products bearing the ${legalConfig.brandName} trademark ` +
        `without authorization through Amazon marketplace (ASIN: ${violationDetails.asin}).`
      );
      doc.moveDown();
      
      doc.fontSize(12).text('DEMANDS:', { bold: true });
      doc.fontSize(11).text('1. Immediately cease all sales of the infringing products;');
      doc.text(`2. Remove all listings bearing the ${legalConfig.brandName} trademark;`);
      doc.text('3. Provide accounting of all sales made to date;');
      doc.text('4. Destroy all counterfeit inventory within 10 business days.');
      doc.moveDown(2);
      
      doc.fontSize(10).text(
        `This notice is issued pursuant to ${template.jurisdiction} law. ` +
        `Failure to comply may result in legal action seeking injunctive relief, monetary damages, and attorney fees.`,
        { align: 'justify' }
      );
      
      doc.moveDown(3);
      if (legalConfig.attorneyName) {
        doc.text('Respectfully,');
        doc.moveDown();
        doc.text(legalConfig.attorneyName);
        if (legalConfig.attorneyEmail) {
          doc.text(legalConfig.attorneyEmail);
        }
      } else {
        doc.text('Respectfully,');
        doc.moveDown();
        doc.text(`${legalConfig.brandOwner}`);
        doc.text('Authorized Representative');
      }
      
      doc.end();
    });
  }
}