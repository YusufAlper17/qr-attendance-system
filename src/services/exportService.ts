import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import JSZip from 'jszip';
import { Attendee } from '../types';
import { generateQRWithLabel, generateQRCodeBlob } from './qrService';
import { formatDate } from '../utils/dateHelpers';

/**
 * Tüm QR kodları tek PDF'de indir
 */
export const exportQRCodesToPDF = async (
  attendees: Attendee[],
  listName: string
): Promise<void> => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  
  // Başlık
  pdf.setFontSize(16);
  pdf.text(listName, pageWidth / 2, 15, { align: 'center' });
  pdf.setFontSize(10);
  pdf.text(`Toplam: ${attendees.length} kişi`, pageWidth / 2, 22, { align: 'center' });
  
  let yPos = 30;
  const qrSize = 60;
  const margin = 10;
  const cols = 2;
  const colWidth = (pageWidth - margin * (cols + 1)) / cols;
  
  for (let i = 0; i < attendees.length; i++) {
    const attendee = attendees[i];
    const col = i % cols;
    const xPos = margin + col * (colWidth + margin);
    
    // Yeni sayfa gerekiyorsa
    if (yPos + qrSize + 20 > pageHeight - 10) {
      pdf.addPage();
      yPos = 20;
    }
    
    try {
      // Date objesini normalize et
      const expiryTime = attendee.expiryDate instanceof Date 
        ? attendee.expiryDate.getTime() 
        : new Date(attendee.expiryDate).getTime();
      
      // QR kod canvas oluştur
      const canvas = await generateQRWithLabel(
        attendee.attendeeId,
        attendee.listId,
        expiryTime,
        attendee.name
      );
      
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', xPos, yPos, qrSize, qrSize + 10);
      
      // Her satırın sonunda yPos'u artır
      if (col === cols - 1) {
        yPos += qrSize + 15;
      }
    } catch (error) {
      console.error('QR kod oluşturma hatası:', attendee.name, error);
    }
  }
  
  pdf.save(`${listName}_QR_Kodlari.pdf`);
};

/**
 * Tek bir QR kodu PNG olarak indir
 */
export const exportSingleQRCodePNG = async (
  attendee: Attendee
): Promise<void> => {
  try {
    // Date objesini normalize et
    const expiryTime = attendee.expiryDate instanceof Date 
      ? attendee.expiryDate.getTime() 
      : new Date(attendee.expiryDate).getTime();
    
    const blob = await generateQRCodeBlob(
      attendee.attendeeId,
      attendee.listId,
      expiryTime
    );
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${attendee.name}_QR.png`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    throw new Error('QR kod indirilemedi');
  }
};

/**
 * Tüm QR kodları ZIP dosyası olarak indir
 */
export const exportQRCodesToZIP = async (
  attendees: Attendee[],
  listName: string
): Promise<void> => {
  const zip = new JSZip();
  const qrFolder = zip.folder('QR_Kodlari');
  
  if (!qrFolder) {
    throw new Error('ZIP klasörü oluşturulamadı');
  }
  
  for (const attendee of attendees) {
    try {
      // Date objesini normalize et
      const expiryTime = attendee.expiryDate instanceof Date 
        ? attendee.expiryDate.getTime() 
        : new Date(attendee.expiryDate).getTime();
      
      const blob = await generateQRCodeBlob(
        attendee.attendeeId,
        attendee.listId,
        expiryTime
      );
      
      const fileName = `${attendee.name.replace(/[^a-z0-9]/gi, '_')}_${attendee.attendeeId}.png`;
      qrFolder.file(fileName, blob);
    } catch (error) {
      console.error(`${attendee.name} için QR kod oluşturulamadı:`, error);
    }
  }
  
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${listName}_QR_Kodlari.zip`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Email paylaşım linki oluştur (mailto:)
 */
export const generateEmailLink = (
  listName: string,
  attendeeCount: number,
  appUrl: string = window.location.origin
): string => {
  const subject = encodeURIComponent(`${listName} - QR Yoklama Sistemi`);
  const body = encodeURIComponent(
    `Merhaba,\n\n${listName} için QR yoklama sistemi hazırlandı.\n\n` +
    `Toplam ${attendeeCount} kişi için QR kodları oluşturuldu.\n\n` +
    `Sisteme erişim: ${appUrl}\n\n` +
    `QR kodları uygulamadan indirilebilir.\n\n` +
    `İyi günler.`
  );
  
  return `mailto:?subject=${subject}&body=${body}`;
};

/**
 * Yoklama listesini Excel olarak export et
 */
export const exportAttendanceToExcel = async (
  attendees: Attendee[],
  listName: string
): Promise<void> => {
  const XLSX = await import('xlsx');
  
  const data = attendees.map(a => {
    // Excel verilerini al
    const extraData = { ...a.extraData };
    
    // Sıralama: ExtraData -> Durum -> Taranma Zamanı (en sonda)
    return {
      ...extraData,
      'Durum': a.isPresent ? 'Geldi' : 'Gelmedi',
      'Taranma Zamanı': a.scannedAt ? formatDate(a.scannedAt) : '-',
      'Geçerlilik Tarihi': formatDate(a.expiryDate)
    };
  });
  
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Yoklama');
  
  XLSX.writeFile(wb, `${listName}_Yoklama.xlsx`);
};

/**
 * Yoklama raporunu PDF olarak export et
 */
export const exportAttendanceReportPDF = (
  attendees: Attendee[],
  listName: string,
  statistics: { total: number; present: number; absent: number; percentage: number },
  columns?: string[]
): void => {
  const pdf = new jsPDF('l', 'mm', 'a4'); // Landscape mode for more columns
  
  // Türkçe karakter desteği için encoding
  pdf.setFont('helvetica');
  pdf.setLanguage('tr');
  
  // Başlık
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text(listName, pdf.internal.pageSize.getWidth() / 2, 15, { align: 'center' });
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Yoklama Raporu', pdf.internal.pageSize.getWidth() / 2, 25, { align: 'center' });
  
  pdf.setFontSize(11);
  const currentDate = formatDate(new Date());
  pdf.text(`Tarih: ${currentDate}`, pdf.internal.pageSize.getWidth() / 2, 32, { align: 'center' });
  
  // İstatistikler - Daha modern ve okunabilir
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  
  const statsY = 45;
  const statsSpacing = 70;
  
  pdf.text(`Toplam: ${statistics.total}`, 20, statsY);
  pdf.text(`Gelen: ${statistics.present}`, 20 + statsSpacing, statsY);
  pdf.text(`Gelmeyen: ${statistics.absent}`, 20 + statsSpacing * 2, statsY);
  pdf.text(`Katılım: %${statistics.percentage}`, 20 + statsSpacing * 3, statsY);
  
  // Tablo başlıkları ve verileri
  let tableHeaders: string[];
  let tableData: any[][];
  
  if (columns && columns.length > 0) {
    // Excel sütunlarını kullan
    tableHeaders = [...columns, 'Durum', 'Taranma Zamanı'];
    tableData = attendees.map(a => [
      ...columns.map(col => String(a.extraData[col] || '-')),
      a.isPresent ? 'Geldi' : 'Gelmedi',
      a.scannedAt ? formatDate(a.scannedAt) : '-'
    ]);
  } else {
    // Varsayılan format
    tableHeaders = ['İsim', 'Durum', 'Taranma Zamanı'];
    tableData = attendees.map(a => [
      a.name,
      a.isPresent ? 'Geldi' : 'Gelmedi',
      a.scannedAt ? formatDate(a.scannedAt) : '-'
    ]);
  }
  
  autoTable(pdf, {
    head: [tableHeaders],
    body: tableData,
    startY: 58,
    theme: 'grid',
    styles: { 
      fontSize: 9,
      font: 'helvetica',
      fontStyle: 'normal',
      cellPadding: 4,
      overflow: 'linebreak',
      halign: 'left'
    },
    headStyles: { 
      fillColor: [37, 99, 235], // Blue-600
      textColor: [255, 255, 255],
      fontSize: 10,
      font: 'helvetica',
      fontStyle: 'bold',
      halign: 'center'
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251] // Light gray
    },
    margin: { top: 58, left: 14, right: 14 },
    didParseCell: (data) => {
      // Türkçe karakterleri korumak için encoding ayarı
      if (data.cell.text && typeof data.cell.text === 'string') {
        data.cell.text = [data.cell.text];
      }
    }
  });
  
  // Footer - Sayfa numarası
  const pageCount = (pdf as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.text(
      `Sayfa ${i} / ${pageCount}`,
      pdf.internal.pageSize.getWidth() / 2,
      pdf.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  pdf.save(`${listName}_Rapor.pdf`);
};

