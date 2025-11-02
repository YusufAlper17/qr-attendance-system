import React, { createContext, useContext, useState } from 'react';

type Language = 'tr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  tr: {
    // Dashboard
    'app.title': 'QR Yoklama Sistemi',
    'app.subtitle': 'Yoklama listelerinizi yönetin',
    'dashboard.createList': 'Yeni Liste Oluştur',
    'dashboard.noLists': 'Henüz liste yok',
    'dashboard.noListsDesc': 'Başlamak için yeni bir yoklama listesi oluşturun',
    'dashboard.createFirst': 'İlk Listenizi Oluşturun',
    'dashboard.total': 'Toplam Kişi',
    'dashboard.present': 'Gelen',
    'dashboard.absent': 'Gelmeyen',
    'dashboard.created': 'Oluşturulma',
    
    // List Manager
    'list.create': 'Yeni Liste Oluştur',
    'list.name': 'Liste Adı',
    'list.namePlaceholder': 'Örn: 2024 Yıl Sonu Toplantısı',
    'list.description': 'Açıklama',
    'list.descPlaceholder': 'Liste hakkında kısa açıklama...',
    'list.validity': 'Geçerlilik Süresi (Gün)',
    'list.excelFile': 'Excel Dosyası',
    'list.selectFile': 'Dosya seç',
    'list.dragDrop': 'veya sürükle bırak',
    'list.preview': 'Önizleme',
    'list.people': 'kişi',
    'list.morePeople': 'kişi daha...',
    'list.cancel': 'İptal',
    'list.create.button': 'Liste Oluştur',
    'list.creating': 'Oluşturuluyor...',
    'list.success': 'Liste başarıyla oluşturuldu!',
    'list.error': 'Liste oluşturulurken hata oluştu',
    
    // Attendance View
    'attendance.scanQR': 'QR Tara',
    'attendance.viewQR': 'QR Kodları Görüntüle',
    'attendance.total': 'Toplam',
    'attendance.came': 'Gelen',
    'attendance.absent': 'Gelmeyen',
    'attendance.participation': 'Katılım',
    'attendance.exportPDF': 'QR Kodları PDF',
    'attendance.exportZIP': 'QR Kodları ZIP',
    'attendance.exportExcel': 'Yoklama Excel',
    'attendance.exportReport': 'Rapor PDF',
    'attendance.sendEmail': 'Email Gönder',
    'attendance.deleteList': 'Listeyi Sil',
    'attendance.searchPlaceholder': 'İsim veya ID ara...',
    'attendance.all': 'Tümü',
    'attendance.noResults': 'Sonuç bulunamadı',
    'attendance.id': 'ID',
    'attendance.name': 'İsim',
    'attendance.status': 'Durum',
    'attendance.scanTime': 'Taranma Zamanı',
    'attendance.attended': 'Geldi',
    'attendance.notAttended': 'Gelmedi',
    
    // QR Generator
    'qr.title': 'QR Kodları',
    'qr.totalCodes': 'Toplam',
    'qr.codesInfo': 'QR kod - Her kişi için ayrı QR kod indirilebilir',
    'qr.download': 'İndir',
    'qr.validity': 'Geçerlilik',
    'qr.participated': 'Katıldı',
    'qr.loading': 'Yükleniyor...',
    
    // Scanner
    'scanner.title': 'QR Kod Tarayıcı',
    'scanner.subtitle': 'QR kodu kamera önüne tutun',
    'scanner.active': 'Tarama aktif',
    'scanner.processing': 'İşleniyor...',
    'scanner.close': 'Kapat',
    'scanner.welcome': 'Hoş geldiniz',
    'scanner.expired': 'QR kodun geçerlilik süresi dolmuş',
    'scanner.alreadyScanned': 'zaten kayıt edilmiş',
    'scanner.notFound': 'Katılımcı bulunamadı',
    'scanner.invalid': 'Geçersiz QR kod',
    
    // Common
    'common.back': 'Geri',
    'common.close': 'Kapat',
    'common.save': 'Kaydet',
    'common.delete': 'Sil',
    'common.edit': 'Düzenle',
    'common.search': 'Ara',
    'common.loading': 'Yükleniyor...',
    'common.noDescription': 'Açıklama yok',
    
    // Settings
    'settings.language': 'Dil',
    'settings.theme': 'Tema',
    'settings.light': 'Açık',
    'settings.dark': 'Koyu',
    'settings.turkish': 'Türkçe',
    'settings.english': 'English',
    
    // Toast Messages
    'toast.listCreated': 'Liste başarıyla oluşturuldu',
    'toast.listDeleted': 'Liste silindi',
    'toast.listDeleteError': 'Liste silinemedi',
    'toast.allListsDeleted': 'liste silindi',
    'toast.listsDeleteError': 'Listeler silinirken hata oluştu',
    'toast.excelLoaded': 'kayıt yüklendi',
    'toast.excelError': 'Excel dosyası okunamadı',
    'toast.excelMinRows': 'Excel dosyası en az 2 satır içermelidir (başlık + veri)',
    'toast.excelNoData': 'Excel dosyasında geçerli veri bulunamadı',
    'toast.qrDownloaded': 'QR kod indirildi',
    'toast.qrDownloadError': 'QR kod indirilemedi',
    'toast.pdfDownloaded': 'PDF indirildi',
    'toast.pdfError': 'PDF oluşturulamadı',
    'toast.zipDownloaded': 'ZIP dosyası indirildi',
    'toast.zipError': 'ZIP oluşturulamadı',
    'toast.excelDownloaded': 'Excel indirildi',
    'toast.excelDownloadError': 'Excel oluşturulamadı',
    'toast.reportDownloaded': 'Rapor indirildi',
    'toast.reportError': 'Rapor oluşturulamadı',
    'toast.qrCodesError': 'QR kodları oluşturulurken hata oluştu',
    
    // Additional UI Elements
    'ui.templates': 'Şablonlar',
    'ui.deleteAllLists': 'Tüm Listeleri Sil',
    'ui.deleteAllConfirm': 'Bu işlem geri alınamaz. Tüm listeler ve içlerindeki katılımcı bilgileri kalıcı olarak silinecektir.',
    'ui.cancel': 'İptal',
    'ui.yesDelete': 'Evet, Sil',
    'ui.deleting': 'Siliniyor...',
    'ui.deleteList': 'Listeyi sil',
    'ui.deleteListConfirm': 'listesini silmek istediğinizden emin misiniz?',
    'ui.excelHelperText': 'Excel dosyanızı yükleyerek hızlıca başlayabilirsiniz',
    'ui.listsToDelete': 'liste silinecek',
    'ui.back': 'Geri',
    'ui.participantActions': 'Katılımcı İşlemleri',
    'ui.addParticipant': 'Katılımcı Ekle',
    'ui.batchOperation': 'Toplu İşlem',
    'ui.export': 'Dışa Aktarma',
    'ui.dangerZone': 'Tehlikeli Bölge',
    'ui.deletePermanently': 'Listeyi Kalıcı Olarak Sil',
    'ui.searchFilter': 'Arama ve Filtreleme',
    'ui.clearSearch': 'Aramayı Temizle',
    'ui.searchPlaceholderExtended': 'İsim, soyisim veya herhangi bir bilgide ara...',
    'ui.resultsShowing': 'sonuç gösteriliyor',
    'ui.totalRecords': 'toplam',
    'ui.records': 'kayıt',
    'ui.clearFilters': 'Filtreleri Temizle',
    'ui.status': 'Durum',
    'ui.scanTime': 'Taranma Zamanı',
    'ui.actions': 'İşlemler',
    'ui.edit': 'Düzenle',
    'ui.viewQRCode': 'QR Kodu Görüntüle',
    'ui.noResults': 'Sonuç bulunamadı',
    'ui.noParticipantsYet': 'Henüz katılımcı yok',
    'ui.changeSearchCriteria': 'Arama kriterlerinizi değiştirmeyi deneyin',
    'ui.useAddButton': 'Katılımcı eklemek için yukarıdaki butonu kullanabilirsiniz',
    'ui.totalAttendees': 'Toplam Katılımcı',
    'ui.present': 'Gelen',
    'ui.absent': 'Gelmeyen',
    'ui.attendanceRate': 'Katılım Oranı',
    'ui.downloading': 'İndiriliyor...',
    'ui.qrPdf': 'QR PDF',
    'ui.qrZip': 'QR ZIP',
    'ui.excel': 'Excel',
    'ui.report': 'Rapor',
    'ui.email': 'Email',
    'ui.totalQRCodes': 'Toplam',
    'ui.qrCodesCanDownload': 'QR kod - Her kişi için ayrı QR kod indirilebilir',
    'ui.searchNameOrId': 'İsim veya ID ara...',
    'ui.qrForDownloaded': 'için QR kod indirildi',
    'ui.scanSuccessful': 'Tarama işlemi başarısız',
    
    // Welcome Screen
    'welcome.badge': 'Kurumsal Yoklama Çözümü',
    'welcome.title1': 'QR Kod ile',
    'welcome.title2': 'Akıllı Yoklama',
    'welcome.description': 'Etkinlikleriniz, toplantılarınız ve kurslarınız için profesyonel katılım takip sistemi. Excel entegrasyonu ile dakikalar içinde başlayın.',
    'welcome.getStarted': 'Hemen Başla',
    'welcome.startNow': 'Şimdi Başla',
    'welcome.skip': 'Atla',
    'welcome.ready': 'Hazır mısınız?',
    'welcome.readyDesc': 'İlk listenizi oluşturmak sadece birkaç saniye alır',
    
    // Features
    'features.excelBased': 'Excel Tabanlı',
    'features.excelBasedDesc': 'Mevcut Excel listelerinizi hızlıca içe aktarın',
    'features.qrSystem': 'QR Kod Sistemi',
    'features.qrSystemDesc': 'Her katılımcı için benzersiz, güvenli QR kodlar',
    'features.easyManagement': 'Kolay Yönetim',
    'features.easyManagementDesc': 'Katılımcıları kolayca takip edin ve yönetin',
    'features.detailedReports': 'Detaylı Raporlar',
    'features.detailedReportsDesc': 'Anlık istatistikler ve kapsamlı raporlama',
    
    // Steps
    'steps.howItWorks': 'Nasıl Çalışır?',
    'steps.howItWorksDesc': '4 basit adımda profesyonel yoklama sistemi',
    'steps.createList': 'Liste Oluştur',
    'steps.createListDesc': 'Excel dosyanızı yükleyin veya manuel olarak oluşturun',
    'steps.generateQR': 'QR Kodları Oluştur',
    'steps.generateQRDesc': 'Otomatik olarak her katılımcı için QR kod üretilir',
    'steps.takeAttendance': 'Yoklama Al',
    'steps.takeAttendanceDesc': 'Mobil kamera ile QR kodları tarayarak katılım kaydedin',
    'steps.createReport': 'Rapor Oluştur',
    'steps.createReportDesc': 'Detaylı katılım raporlarını PDF veya Excel olarak indirin',
    
    // Benefits
    'benefits.fastEasy': 'Hızlı ve Kolay Kullanım',
    'benefits.secure': 'Güvenli ve Şifreli Veriler',
    'benefits.timeSaving': 'Zaman Tasarrufu',
    'benefits.enterprise': 'Kurumsal Çözüm',
    
    // Stats
    'stats.free': 'Ücretsiz',
    'stats.setup': 'Kurulum',
    'stats.lists': 'Liste Sayısı',
    'stats.access': 'Erişim',
    
    // Advanced Features
    'advanced.title': 'Gelişmiş Özellikler',
    'advanced.subtitle': 'Profesyonel ihtiyaçlarınız için güçlü araçlar',
    'advanced.multiExport': 'Çoklu Export',
    'advanced.multiExportDesc': 'PDF, Excel, ZIP formatlarında raporlar',
    'advanced.mobileCompatible': 'Mobil Uyumlu',
    'advanced.mobileCompatibleDesc': 'Tüm cihazlardan QR tarama',
    'advanced.liveStats': 'Anlık İstatistik',
    'advanced.liveStatsDesc': 'Gerçek zamanlı katılım takibi',
    'advanced.batchOps': 'Toplu İşlemler',
    'advanced.batchOpsDesc': 'Batch operasyonlar ve otomatikleştirme',
    
    // Use Cases
    'useCases.title': 'Kimler Kullanabilir?',
    'useCases.subtitle': 'Her türlü organizasyon için ideal çözüm',
    'useCases.companies': 'Şirketler',
    'useCases.meetingAttendance': 'Toplantı yoklaması',
    'useCases.trainingTracking': 'Eğitim takibi',
    'useCases.eventManagement': 'Etkinlik yönetimi',
    'useCases.educational': 'Eğitim Kurumları',
    'useCases.classAttendance': 'Ders katılımı',
    'useCases.seminarTracking': 'Seminer takibi',
    'useCases.examControl': 'Sınav kontrolü',
    'useCases.eventOrganizers': 'Etkinlik Organizatörleri',
    'useCases.conferenceEntry': 'Konferans girişi',
    'useCases.workshopAttendance': 'Workshop katılımı',
    'useCases.certificateTracking': 'Sertifika takibi',
    
    // QR Service Messages
    'qrService.expired': 'QR kodun geçerlilik süresi dolmuş',
    'qrService.invalid': 'Geçersiz QR kod',
    'qrService.notFound': 'Katılımcı bulunamadı',
    'qrService.alreadyScanned': 'zaten kayıt edilmiş',
    'qrService.welcome': 'Hoş geldiniz',
    'qrService.qrExpired': 'QR kodun süresi dolmuş',
    'qrService.cannotGenerate': 'QR kod oluşturulamadı',
    
    // Attendee Editor
    'attendeeEditor.added': 'Katılımcı eklendi',
    'attendeeEditor.updated': 'Katılımcı güncellendi',
    'attendeeEditor.saveError': 'Katılımcı kaydedilemedi',
    
    // Batch Operations
    'batch.markedPresent': 'katılımcı \'Geldi\' olarak işaretlendi',
    'batch.markedAbsent': 'katılımcı \'Gelmedi\' olarak işaretlendi',
    'batch.deleted': 'katılımcı silindi',
    'batch.deleteConfirm': 'katılımcıyı silmek istediğinizden emin misiniz?',
    'batch.operationFailed': 'İşlem başarısız',
    'batch.deleteFailed': 'Silme işlemi başarısız',
    'batch.excelExported': 'Excel dosyası indirildi',
    'batch.exportFailed': 'Export işlemi başarısız',
    
    // List Manager Errors
    'listManager.createError': 'Liste oluşturulamadı',
    'listManager.unknownError': 'Bilinmeyen hata',
  },
  en: {
    // Dashboard
    'app.title': 'QR Attendance System',
    'app.subtitle': 'Manage your attendance lists',
    'dashboard.createList': 'Create New List',
    'dashboard.noLists': 'No lists yet',
    'dashboard.noListsDesc': 'Create a new attendance list to get started',
    'dashboard.createFirst': 'Create Your First List',
    'dashboard.total': 'Total People',
    'dashboard.present': 'Present',
    'dashboard.absent': 'Absent',
    'dashboard.created': 'Created',
    
    // List Manager
    'list.create': 'Create New List',
    'list.name': 'List Name',
    'list.namePlaceholder': 'e.g., 2024 Year End Meeting',
    'list.description': 'Description',
    'list.descPlaceholder': 'Brief description of the list...',
    'list.validity': 'Validity Period (Days)',
    'list.excelFile': 'Excel File',
    'list.selectFile': 'Select file',
    'list.dragDrop': 'or drag and drop',
    'list.preview': 'Preview',
    'list.people': 'people',
    'list.morePeople': 'more people...',
    'list.cancel': 'Cancel',
    'list.create.button': 'Create List',
    'list.creating': 'Creating...',
    'list.success': 'List created successfully!',
    'list.error': 'Error creating list',
    
    // Attendance View
    'attendance.scanQR': 'Scan QR',
    'attendance.viewQR': 'View QR Codes',
    'attendance.total': 'Total',
    'attendance.came': 'Present',
    'attendance.absent': 'Absent',
    'attendance.participation': 'Attendance',
    'attendance.exportPDF': 'QR Codes PDF',
    'attendance.exportZIP': 'QR Codes ZIP',
    'attendance.exportExcel': 'Attendance Excel',
    'attendance.exportReport': 'Report PDF',
    'attendance.sendEmail': 'Send Email',
    'attendance.deleteList': 'Delete List',
    'attendance.searchPlaceholder': 'Search name or ID...',
    'attendance.all': 'All',
    'attendance.noResults': 'No results found',
    'attendance.id': 'ID',
    'attendance.name': 'Name',
    'attendance.status': 'Status',
    'attendance.scanTime': 'Scan Time',
    'attendance.attended': 'Present',
    'attendance.notAttended': 'Absent',
    
    // QR Generator
    'qr.title': 'QR Codes',
    'qr.totalCodes': 'Total',
    'qr.codesInfo': 'QR codes - Individual QR code can be downloaded for each person',
    'qr.download': 'Download',
    'qr.validity': 'Valid Until',
    'qr.participated': 'Attended',
    'qr.loading': 'Loading...',
    
    // Scanner
    'scanner.title': 'QR Code Scanner',
    'scanner.subtitle': 'Hold QR code in front of camera',
    'scanner.active': 'Scanning active',
    'scanner.processing': 'Processing...',
    'scanner.close': 'Close',
    'scanner.welcome': 'Welcome',
    'scanner.expired': 'QR code has expired',
    'scanner.alreadyScanned': 'already registered',
    'scanner.notFound': 'Attendee not found',
    'scanner.invalid': 'Invalid QR code',
    
    // Common
    'common.back': 'Back',
    'common.close': 'Close',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.search': 'Search',
    'common.loading': 'Loading...',
    'common.noDescription': 'No description',
    
    // Settings
    'settings.language': 'Language',
    'settings.theme': 'Theme',
    'settings.light': 'Light',
    'settings.dark': 'Dark',
    'settings.turkish': 'Türkçe',
    'settings.english': 'English',
    
    // Toast Messages
    'toast.listCreated': 'List created successfully',
    'toast.listDeleted': 'List deleted',
    'toast.listDeleteError': 'Failed to delete list',
    'toast.allListsDeleted': 'lists deleted',
    'toast.listsDeleteError': 'Error deleting lists',
    'toast.excelLoaded': 'records loaded',
    'toast.excelError': 'Could not read Excel file',
    'toast.excelMinRows': 'Excel file must contain at least 2 rows (header + data)',
    'toast.excelNoData': 'No valid data found in Excel file',
    'toast.qrDownloaded': 'QR code downloaded',
    'toast.qrDownloadError': 'Failed to download QR code',
    'toast.pdfDownloaded': 'PDF downloaded',
    'toast.pdfError': 'Failed to create PDF',
    'toast.zipDownloaded': 'ZIP file downloaded',
    'toast.zipError': 'Failed to create ZIP',
    'toast.excelDownloaded': 'Excel downloaded',
    'toast.excelDownloadError': 'Failed to create Excel',
    'toast.reportDownloaded': 'Report downloaded',
    'toast.reportError': 'Failed to create report',
    'toast.qrCodesError': 'Error generating QR codes',
    
    // Additional UI Elements
    'ui.templates': 'Templates',
    'ui.deleteAllLists': 'Delete All Lists',
    'ui.deleteAllConfirm': 'This action cannot be undone. All lists and their participant information will be permanently deleted.',
    'ui.cancel': 'Cancel',
    'ui.yesDelete': 'Yes, Delete',
    'ui.deleting': 'Deleting...',
    'ui.deleteList': 'Delete list',
    'ui.deleteListConfirm': 'Are you sure you want to delete the list?',
    'ui.excelHelperText': 'You can quickly get started by uploading your Excel file',
    'ui.listsToDelete': 'lists will be deleted',
    'ui.back': 'Back',
    'ui.participantActions': 'Participant Actions',
    'ui.addParticipant': 'Add Participant',
    'ui.batchOperation': 'Batch Operation',
    'ui.export': 'Export',
    'ui.dangerZone': 'Danger Zone',
    'ui.deletePermanently': 'Delete List Permanently',
    'ui.searchFilter': 'Search and Filter',
    'ui.clearSearch': 'Clear Search',
    'ui.searchPlaceholderExtended': 'Search by name, surname or any information...',
    'ui.resultsShowing': 'results showing',
    'ui.totalRecords': 'total',
    'ui.records': 'records',
    'ui.clearFilters': 'Clear Filters',
    'ui.status': 'Status',
    'ui.scanTime': 'Scan Time',
    'ui.actions': 'Actions',
    'ui.edit': 'Edit',
    'ui.viewQRCode': 'View QR Code',
    'ui.noResults': 'No results found',
    'ui.noParticipantsYet': 'No participants yet',
    'ui.changeSearchCriteria': 'Try changing your search criteria',
    'ui.useAddButton': 'You can use the button above to add participants',
    'ui.totalAttendees': 'Total Attendees',
    'ui.present': 'Present',
    'ui.absent': 'Absent',
    'ui.attendanceRate': 'Attendance Rate',
    'ui.downloading': 'Downloading...',
    'ui.qrPdf': 'QR PDF',
    'ui.qrZip': 'QR ZIP',
    'ui.excel': 'Excel',
    'ui.report': 'Report',
    'ui.email': 'Email',
    'ui.totalQRCodes': 'Total',
    'ui.qrCodesCanDownload': 'QR codes - Individual QR code can be downloaded for each person',
    'ui.searchNameOrId': 'Search name or ID...',
    'ui.qrForDownloaded': 'QR code downloaded for',
    'ui.scanSuccessful': 'Scan failed',
    
    // Welcome Screen
    'welcome.badge': 'Enterprise Attendance Solution',
    'welcome.title1': 'Smart Attendance',
    'welcome.title2': 'with QR Code',
    'welcome.description': 'Professional attendance tracking system for your events, meetings and courses. Get started in minutes with Excel integration.',
    'welcome.getStarted': 'Get Started',
    'welcome.startNow': 'Start Now',
    'welcome.skip': 'Skip',
    'welcome.ready': 'Ready to get started?',
    'welcome.readyDesc': 'Creating your first list takes only a few seconds',
    
    // Features
    'features.excelBased': 'Excel Based',
    'features.excelBasedDesc': 'Import your existing Excel lists quickly',
    'features.qrSystem': 'QR Code System',
    'features.qrSystemDesc': 'Unique, secure QR codes for each participant',
    'features.easyManagement': 'Easy Management',
    'features.easyManagementDesc': 'Track and manage participants easily',
    'features.detailedReports': 'Detailed Reports',
    'features.detailedReportsDesc': 'Real-time statistics and comprehensive reporting',
    
    // Steps
    'steps.howItWorks': 'How It Works?',
    'steps.howItWorksDesc': 'Professional attendance system in 4 simple steps',
    'steps.createList': 'Create List',
    'steps.createListDesc': 'Upload your Excel file or create manually',
    'steps.generateQR': 'Generate QR Codes',
    'steps.generateQRDesc': 'QR codes are automatically generated for each participant',
    'steps.takeAttendance': 'Take Attendance',
    'steps.takeAttendanceDesc': 'Record attendance by scanning QR codes with mobile camera',
    'steps.createReport': 'Create Report',
    'steps.createReportDesc': 'Download detailed attendance reports as PDF or Excel',
    
    // Benefits
    'benefits.fastEasy': 'Fast and Easy to Use',
    'benefits.secure': 'Secure and Encrypted Data',
    'benefits.timeSaving': 'Time Saving',
    'benefits.enterprise': 'Enterprise Solution',
    
    // Stats
    'stats.free': 'Free',
    'stats.setup': 'Setup',
    'stats.lists': 'List Count',
    'stats.access': 'Access',
    
    // Advanced Features
    'advanced.title': 'Advanced Features',
    'advanced.subtitle': 'Powerful tools for your professional needs',
    'advanced.multiExport': 'Multiple Export',
    'advanced.multiExportDesc': 'Reports in PDF, Excel, ZIP formats',
    'advanced.mobileCompatible': 'Mobile Compatible',
    'advanced.mobileCompatibleDesc': 'QR scanning from all devices',
    'advanced.liveStats': 'Live Statistics',
    'advanced.liveStatsDesc': 'Real-time attendance tracking',
    'advanced.batchOps': 'Batch Operations',
    'advanced.batchOpsDesc': 'Batch operations and automation',
    
    // Use Cases
    'useCases.title': 'Who Can Use It?',
    'useCases.subtitle': 'Ideal solution for all types of organizations',
    'useCases.companies': 'Companies',
    'useCases.meetingAttendance': 'Meeting attendance',
    'useCases.trainingTracking': 'Training tracking',
    'useCases.eventManagement': 'Event management',
    'useCases.educational': 'Educational Institutions',
    'useCases.classAttendance': 'Class attendance',
    'useCases.seminarTracking': 'Seminar tracking',
    'useCases.examControl': 'Exam control',
    'useCases.eventOrganizers': 'Event Organizers',
    'useCases.conferenceEntry': 'Conference entry',
    'useCases.workshopAttendance': 'Workshop attendance',
    'useCases.certificateTracking': 'Certificate tracking',
    
    // QR Service Messages
    'qrService.expired': 'QR code validity has expired',
    'qrService.invalid': 'Invalid QR code',
    'qrService.notFound': 'Attendee not found',
    'qrService.alreadyScanned': 'already registered',
    'qrService.welcome': 'Welcome',
    'qrService.qrExpired': 'QR code has expired',
    'qrService.cannotGenerate': 'QR code could not be generated',
    
    // Attendee Editor
    'attendeeEditor.added': 'Attendee added',
    'attendeeEditor.updated': 'Attendee updated',
    'attendeeEditor.saveError': 'Failed to save attendee',
    
    // Batch Operations
    'batch.markedPresent': 'attendees marked as \'Present\'',
    'batch.markedAbsent': 'attendees marked as \'Absent\'',
    'batch.deleted': 'attendees deleted',
    'batch.deleteConfirm': 'attendees to delete. Are you sure?',
    'batch.operationFailed': 'Operation failed',
    'batch.deleteFailed': 'Delete operation failed',
    'batch.excelExported': 'Excel file downloaded',
    'batch.exportFailed': 'Export operation failed',
    
    // List Manager Errors
    'listManager.createError': 'Could not create list',
    'listManager.unknownError': 'Unknown error',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved === 'en' || saved === 'tr') ? saved : 'tr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.tr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

