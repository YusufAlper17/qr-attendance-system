import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, 
  Edit, 
  CheckSquare, 
  Users, 
  UserCheck, 
  UserX, 
  TrendingUp,
  Download,
  FileText,
  Mail,
  Trash2,
  QrCode,
  FileSpreadsheet,
  Archive,
  Search,
  Filter
} from 'lucide-react';
import {
  getListById,
  getAttendeesByListId,
  getListStatistics,
  deleteList
} from '../services/database';
import {
  exportQRCodesToPDF,
  exportQRCodesToZIP,
  exportAttendanceToExcel,
  exportAttendanceReportPDF,
  generateEmailLink
} from '../services/exportService';
import { AttendanceList, Attendee, ListStatistics } from '../types';
import Button from './common/Button';
import Card from './common/Card';
import Loading from './common/Loading';
import SingleQRModal from './common/SingleQRModal';
import AttendeeEditor from './AttendeeEditor';
import BatchOperations from './BatchOperations';
import { formatDate } from '../utils/dateHelpers';
import { useLanguage } from '../contexts/LanguageContext';

interface AttendanceViewProps {
  listId: string;
  onClose: () => void;
  onOpenQRGenerator: (attendees: Attendee[], listName: string) => void;
  onOpenScanner: () => void;
}

const AttendanceView: React.FC<AttendanceViewProps> = ({
  listId,
  onClose,
  onOpenQRGenerator,
  onOpenScanner
}) => {
  const [list, setList] = useState<AttendanceList | null>(null);
  const attendees = useLiveQuery(() => getAttendeesByListId(listId), [listId]);
  const [statistics, setStatistics] = useState<ListStatistics>({
    total: 0,
    present: 0,
    absent: 0,
    percentage: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'present' | 'absent'>('all');
  const [loading, setLoading] = useState(true);
  const [selectedAttendee, setSelectedAttendee] = useState<Attendee | null>(null);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isAttendeeEditorOpen, setIsAttendeeEditorOpen] = useState(false);
  const [isBatchOperationsOpen, setIsBatchOperationsOpen] = useState(false);
  const [editorMode, setEditorMode] = useState<'add' | 'edit'>('add');
  const [selectedAttendees, setSelectedAttendees] = useState<string[]>([]);
  const [exportingPDF, setExportingPDF] = useState(false);
  const [exportingZIP, setExportingZIP] = useState(false);
  const [exportingExcel, setExportingExcel] = useState(false);
  const [exportingReport, setExportingReport] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const listData = await getListById(listId);
      setList(listData || null);
      
      const stats = await getListStatistics(listId);
      setStatistics(stats);
      
      setLoading(false);
    };
    loadData();
  }, [listId, attendees]);

  const { t } = useLanguage();
  
  const filteredAttendees = attendees?.filter((attendee) => {
    // Tüm Excel sütunlarında arama yap
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' || 
                         attendee.name.toLowerCase().includes(searchLower) ||
                         attendee.attendeeId.toLowerCase().includes(searchLower) ||
                         Object.values(attendee.extraData).some(value => 
                           String(value).toLowerCase().includes(searchLower)
                         );
    
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'present' && attendee.isPresent) ||
                         (filterStatus === 'absent' && !attendee.isPresent);
    
    return matchesSearch && matchesFilter;
  }) || [];

  const handleExportPDF = async () => {
    if (!attendees || !list || exportingPDF) return;
    setExportingPDF(true);
    try {
      await exportQRCodesToPDF(attendees, list.name);
      toast.success(t('toast.pdfDownloaded'));
    } catch (error) {
      toast.error(t('toast.pdfError'));
    } finally {
      setExportingPDF(false);
    }
  };

  const handleExportZIP = async () => {
    if (!attendees || !list || exportingZIP) return;
    setExportingZIP(true);
    try {
      await exportQRCodesToZIP(attendees, list.name);
      toast.success(t('toast.zipDownloaded'));
    } catch (error) {
      toast.error(t('toast.zipError'));
    } finally {
      setExportingZIP(false);
    }
  };

  const handleExportExcel = async () => {
    if (!attendees || !list || exportingExcel) return;
    setExportingExcel(true);
    try {
      await exportAttendanceToExcel(attendees, list.name);
      toast.success(t('toast.excelDownloaded'));
    } catch (error) {
      toast.error(t('toast.excelDownloadError'));
    } finally {
      setExportingExcel(false);
    }
  };

  const handleExportReport = () => {
    if (!attendees || !list || exportingReport) return;
    setExportingReport(true);
    try {
      exportAttendanceReportPDF(attendees, list.name, statistics, list.columns);
      toast.success(t('toast.reportDownloaded'));
    } catch (error) {
      toast.error(t('toast.reportError'));
    } finally {
      setExportingReport(false);
    }
  };

  const handleEmailShare = () => {
    if (!list) return;
    const emailLink = generateEmailLink(list.name, statistics.total);
    window.location.href = emailLink;
  };

  const handleDeleteList = async () => {
    if (!list) return;
    if (window.confirm(`"${list.name}" ${t('ui.deleteListConfirm')}`)) {
      try {
        await deleteList(listId);
        toast.success(t('toast.listDeleted'));
        onClose();
      } catch (error) {
        toast.error(t('toast.listDeleteError'));
      }
    }
  };

  if (loading || !list) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text={t('qr.loading')} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-30 border-b border-gray-200 dark:border-gray-700 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                title={t('ui.back')}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{list.name}</h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{list.description}</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="primary"
                onClick={onOpenScanner}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                }
              >
                {t('attendance.scanQR')}
              </Button>
              <Button
                variant="secondary"
                onClick={() => attendees && list && onOpenQRGenerator(attendees, list.name)}
              >
                {t('attendance.viewQR')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards - İyileştirilmiş */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="dark:bg-gray-800 dark:border-gray-700 hover:shadow-lg transition-all duration-300 border-l-4 border-l-gray-500">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {t('ui.totalAttendees')}
                  </p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white">{statistics.total}</p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-full">
                  <Users className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="dark:bg-gray-800 dark:border-gray-700 hover:shadow-lg transition-all duration-300 border-l-4 border-l-green-500">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
                    <UserCheck className="w-4 h-4" />
                    {t('ui.present')}
                  </p>
                  <p className="text-4xl font-bold text-green-600 dark:text-green-400">{statistics.present}</p>
                </div>
                <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-full">
                  <UserCheck className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="dark:bg-gray-800 dark:border-gray-700 hover:shadow-lg transition-all duration-300 border-l-4 border-l-red-500">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
                    <UserX className="w-4 h-4" />
                    {t('ui.absent')}
                  </p>
                  <p className="text-4xl font-bold text-red-600 dark:text-red-400">{statistics.absent}</p>
                </div>
                <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-full">
                  <UserX className="w-8 h-8 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="dark:bg-gray-800 dark:border-gray-700 hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    {t('ui.attendanceRate')}
                  </p>
                  <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">%{statistics.percentage}</p>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${statistics.percentage}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-2 rounded-full ${
                        statistics.percentage >= 70 ? 'bg-green-500' :
                        statistics.percentage >= 40 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                    />
                  </div>
                </div>
                <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full">
                  <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Actions - İyileştirilmiş Gruplandırma */}
        <Card className="mb-6 dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <div className="space-y-4">
            {/* Ana Aksiyonlar */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                {t('ui.participantActions')}
              </h3>
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="success" 
                  size="sm" 
                  onClick={() => {
                    setEditorMode('add');
                    setSelectedAttendee(null);
                    setIsAttendeeEditorOpen(true);
                  }}
                  icon={<UserPlus className="w-4 h-4" />}
                  className="shadow-sm hover:shadow-md transition-shadow"
                >
                  {t('ui.addParticipant')}
                </Button>
                
                <AnimatePresence>
                  {selectedAttendees.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        onClick={() => setIsBatchOperationsOpen(true)}
                        icon={<CheckSquare className="w-4 h-4" />}
                        className="shadow-sm hover:shadow-md transition-shadow"
                      >
                        {t('ui.batchOperation')} ({selectedAttendees.length})
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Dışa Aktarma İşlemleri */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                <Download className="w-4 h-4" />
                {t('ui.export')}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                <Button 
                  variant="primary" 
                  size="sm" 
                  onClick={handleExportPDF} 
                  disabled={exportingPDF}
                  icon={<FileText className="w-4 h-4" />}
                  className="shadow-sm hover:shadow-md transition-shadow"
                >
                  {exportingPDF ? t('ui.downloading') : t('ui.qrPdf')}
                </Button>
                <Button 
                  variant="primary" 
                  size="sm" 
                  onClick={handleExportZIP} 
                  disabled={exportingZIP}
                  icon={<Archive className="w-4 h-4" />}
                  className="shadow-sm hover:shadow-md transition-shadow"
                >
                  {exportingZIP ? t('ui.downloading') : t('ui.qrZip')}
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={handleExportExcel} 
                  disabled={exportingExcel}
                  icon={<FileSpreadsheet className="w-4 h-4" />}
                  className="shadow-sm hover:shadow-md transition-shadow"
                >
                  {exportingExcel ? t('ui.downloading') : t('ui.excel')}
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={handleExportReport} 
                  disabled={exportingReport}
                  icon={<FileText className="w-4 h-4" />}
                  className="shadow-sm hover:shadow-md transition-shadow"
                >
                  {exportingReport ? t('ui.downloading') : t('ui.report')}
                </Button>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={handleEmailShare}
                  icon={<Mail className="w-4 h-4" />}
                  className="shadow-sm hover:shadow-md transition-shadow"
                >
                  {t('ui.email')}
                </Button>
              </div>
            </div>

            {/* Tehlikeli İşlemler */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-3 flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                {t('ui.dangerZone')}
              </h3>
              <Button 
                variant="danger" 
                size="sm" 
                onClick={handleDeleteList}
                icon={<Trash2 className="w-4 h-4" />}
                className="shadow-sm hover:shadow-md transition-shadow"
              >
                {t('ui.deletePermanently')}
              </Button>
            </div>
          </div>
        </Card>

        {/* Filters - İyileştirilmiş */}
        <Card className="mb-6 dark:bg-gray-800 dark:border-gray-700">
          <div className="space-y-4">
            {/* Arama Başlığı */}
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Search className="w-4 h-4" />
                {t('ui.searchFilter')}
              </h3>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {t('ui.clearSearch')}
                </button>
              )}
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              {/* Geliştirilmiş Arama Kutusu */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('ui.searchPlaceholderExtended')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Geliştirilmiş Filtre Butonları */}
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                    filterStatus === 'all'
                      ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-lg scale-105'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:scale-105'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">{t('attendance.all')}</span>
                  <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-2 py-0.5 rounded-full text-xs font-bold">
                    {attendees?.length || 0}
                  </span>
                </button>
                <button
                  onClick={() => setFilterStatus('present')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                    filterStatus === 'present'
                      ? 'bg-green-600 dark:bg-green-500 text-white shadow-lg scale-105'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:scale-105'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  <span className="hidden sm:inline">{t('ui.present')}</span>
                  <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-2 py-0.5 rounded-full text-xs font-bold">
                    {statistics.present}
                  </span>
                </button>
                <button
                  onClick={() => setFilterStatus('absent')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                    filterStatus === 'absent'
                      ? 'bg-red-600 dark:bg-red-500 text-white shadow-lg scale-105'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:scale-105'
                  }`}
                >
                  <UserX className="w-4 h-4" />
                  <span className="hidden sm:inline">{t('ui.absent')}</span>
                  <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-2 py-0.5 rounded-full text-xs font-bold">
                    {statistics.absent}
                  </span>
                </button>
              </div>
            </div>

            {/* Sonuç Sayısı */}
            {filteredAttendees.length !== attendees?.length && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                <span>
                  <strong>{filteredAttendees.length}</strong> {t('ui.resultsShowing')} 
                  {attendees && ` (${t('ui.totalRecords')} ${attendees.length} ${t('ui.records')})`}
                </span>
              </motion.div>
            )}
          </div>
        </Card>

        {/* Attendees List - İyileştirilmiş Tablo */}
        <Card className="dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedAttendees.length === filteredAttendees.length && filteredAttendees.length > 0}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedAttendees(filteredAttendees.map(a => a.id));
                          } else {
                            setSelectedAttendees([]);
                          }
                        }}
                        className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                      />
                      {selectedAttendees.length > 0 && (
                        <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          {selectedAttendees.length}
                        </span>
                      )}
                    </div>
                  </th>
                  {/* Excel sütunlarını göster */}
                  {list.columns.map((column, idx) => (
                    <th
                      key={idx}
                      className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
                    >
                      {column}
                    </th>
                  ))}
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <CheckSquare className="w-4 h-4" />
                      {t('ui.status')}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {t('ui.scanTime')}
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    {t('ui.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                <AnimatePresence>
                  {filteredAttendees.map((attendee, index) => (
                    <motion.tr
                      key={attendee.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.03 }}
                      className={`hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-gray-700 dark:hover:to-gray-750 transition-all duration-200 ${
                        selectedAttendees.includes(attendee.id) ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedAttendees.includes(attendee.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedAttendees([...selectedAttendees, attendee.id]);
                            } else {
                              setSelectedAttendees(selectedAttendees.filter(id => id !== attendee.id));
                            }
                          }}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      {/* Excel verilerini göster */}
                      {list.columns.map((column, idx) => (
                        <td
                          key={idx}
                          className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200"
                        >
                          {String(attendee.extraData[column] || '-')}
                        </td>
                      ))}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <motion.span
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs leading-5 font-bold rounded-full shadow-sm ${
                            attendee.isPresent
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                              : 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
                          }`}
                        >
                          {attendee.isPresent ? (
                            <>
                              <UserCheck className="w-3 h-3" />
                              {t('attendance.attended')}
                            </>
                          ) : (
                            <>
                              <UserX className="w-3 h-3" />
                              {t('attendance.notAttended')}
                            </>
                          )}
                        </motion.span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-medium">
                        {attendee.scannedAt ? (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            {formatDate(attendee.scannedAt)}
                          </div>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-500">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => {
                              setSelectedAttendee(attendee);
                              setEditorMode('edit');
                              setIsAttendeeEditorOpen(true);
                            }}
                            className="p-2.5 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-all shadow-sm hover:shadow-md"
                            title={t('ui.edit')}
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => {
                              setSelectedAttendee(attendee);
                              setIsQRModalOpen(true);
                            }}
                            className="p-2.5 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg transition-all shadow-sm hover:shadow-md"
                            title={t('ui.viewQRCode')}
                          >
                            <QrCode className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          
          {/* Boş Durum - Geliştirilmiş */}
          {filteredAttendees.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full mb-4">
                <Search className="w-10 h-10 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {searchTerm || filterStatus !== 'all' ? t('ui.noResults') : t('ui.noParticipantsYet')}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                {searchTerm || filterStatus !== 'all'
                  ? t('ui.changeSearchCriteria')
                  : t('ui.useAddButton')}
              </p>
              {(searchTerm || filterStatus !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterStatus('all');
                  }}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
                >
                  {t('ui.clearFilters')}
                </button>
              )}
            </motion.div>
          )}
        </Card>
      </main>

      {/* Modals */}
      <SingleQRModal
        isOpen={isQRModalOpen}
        onClose={() => {
          setIsQRModalOpen(false);
          setSelectedAttendee(null);
        }}
        attendee={selectedAttendee}
      />

      {list && (
        <>
          <AttendeeEditor
            isOpen={isAttendeeEditorOpen}
            onClose={() => {
              setIsAttendeeEditorOpen(false);
              setSelectedAttendee(null);
            }}
            list={list}
            attendee={editorMode === 'edit' ? selectedAttendee || undefined : undefined}
            mode={editorMode}
            onSuccess={() => {
              setIsAttendeeEditorOpen(false);
              setSelectedAttendee(null);
            }}
          />

          <BatchOperations
            isOpen={isBatchOperationsOpen}
            onClose={() => setIsBatchOperationsOpen(false)}
            selectedAttendees={attendees?.filter(a => selectedAttendees.includes(a.id)) || []}
            listName={list.name}
            onSuccess={() => {
              setIsBatchOperationsOpen(false);
              setSelectedAttendees([]);
            }}
          />
        </>
      )}
    </div>
  );
};

export default AttendanceView;

