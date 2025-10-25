import type { User } from '@/types';
import { cairoFontBase64 } from './arabicFont';

// Extend the jsPDF type definition to include the autoTable plugin
declare global {
    interface jsPDF {
        autoTable: (options: any) => jsPDF;
    }
}

// A trick to reverse strings for RTL display in jspdf-autotable
const rtlify = (text: string) => text.split('').reverse().join('');

export const exportUsersToPdf = (
    users: User[],
    columns: { header: string; dataKey: keyof User }[],
    filename: string,
    title: string
) => {
    // @ts-ignore
    const doc = new window.jspdf.jsPDF();

    // Add the Cairo font for Arabic support
    doc.addFileToVFS('Cairo-Regular.ttf', cairoFontBase64);
    doc.addFont('Cairo-Regular.ttf', 'Cairo', 'normal');
    doc.setFont('Cairo');

    const tableColumns = columns.map(c => rtlify(c.header));
    const tableRows = users.map(user => {
        return columns.map(col => {
            const data = user[col.dataKey] || '';
            // Ensure data is string and rtlify it for display
            return rtlify(String(data));
        });
    });

    doc.text(rtlify(title), 105, 15, { align: 'center' });

    doc.autoTable({
        head: [tableColumns],
        body: tableRows,
        startY: 25,
        styles: {
            font: 'Cairo',
            halign: 'right', // Align text to the right for RTL
        },
        headStyles: {
            fillColor: [26, 83, 51], // #1a5333
            textColor: 255,
            fontStyle: 'bold',
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245],
        },
    });

    doc.save(filename);
};