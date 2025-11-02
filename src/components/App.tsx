import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Dashboard from './Dashboard';
import ListManager from './ListManager';
import AttendanceView from './AttendanceView';
import QRGenerator from './QRGenerator';
import Scanner from './Scanner';
import WelcomeScreen from './WelcomeScreen';
import TemplateManager, { ListTemplate } from './TemplateManager';
import ErrorBoundary from './common/ErrorBoundary';
import { Attendee } from '../types';
import { useKeyboardShortcuts, KeyboardShortcut } from '../hooks/useKeyboardShortcuts';

type AppView = 'dashboard' | 'attendance' | 'analytics';

const App: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true); // Her zaman landing page ile başla
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [isListManagerOpen, setIsListManagerOpen] = useState(false);
  const [isQRGeneratorOpen, setIsQRGeneratorOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isTemplateManagerOpen, setIsTemplateManagerOpen] = useState(false);
  const [qrAttendees, setQrAttendees] = useState<Attendee[]>([]);
  const [qrListName, setQrListName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<ListTemplate | null>(null);

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
    setIsListManagerOpen(true);
  };

  const handleSkipWelcome = () => {
    setShowWelcome(false);
  };

  const handleOpenList = (listId: string) => {
    setSelectedListId(listId);
    setCurrentView('attendance');
  };

  const handleCloseList = () => {
    setSelectedListId(null);
    setCurrentView('dashboard');
  };

  const handleOpenQRGenerator = (attendees: Attendee[], listName?: string) => {
    setQrAttendees(attendees);
    setQrListName(listName || '');
    setIsQRGeneratorOpen(true);
  };

  const handleUseTemplate = (template: ListTemplate) => {
    setSelectedTemplate(template);
    setIsListManagerOpen(true);
  };

  // Keyboard Shortcuts
  const shortcuts: KeyboardShortcut[] = [
    {
      key: 'n',
      ctrl: true,
      callback: () => setIsListManagerOpen(true),
      description: 'Yeni Liste Oluştur'
    },
    {
      key: 's',
      ctrl: true,
      callback: () => setIsScannerOpen(true),
      description: 'QR Tarayıcı Aç'
    },
    {
      key: 't',
      ctrl: true,
      callback: () => setIsTemplateManagerOpen(true),
      description: 'Şablon Yöneticisi'
    },
    {
      key: 'Escape',
      callback: () => {
        setIsListManagerOpen(false);
        setIsQRGeneratorOpen(false);
        setIsScannerOpen(false);
        setIsTemplateManagerOpen(false);
      },
      description: 'Modalları Kapat'
    }
  ];

  useKeyboardShortcuts(shortcuts);

  if (showWelcome) {
    return (
      <WelcomeScreen
        onGetStarted={handleWelcomeComplete}
        onSkip={handleSkipWelcome}
      />
    );
  }

  return (
    <ErrorBoundary>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {currentView === 'dashboard' && (
        <Dashboard
          onCreateList={() => setIsListManagerOpen(true)}
          onOpenList={handleOpenList}
          onOpenTemplates={() => setIsTemplateManagerOpen(true)}
        />
      )}

      {currentView === 'attendance' && selectedListId && (
        <AttendanceView
          listId={selectedListId}
          onClose={handleCloseList}
          onOpenQRGenerator={(attendees, listName) => {
            handleOpenQRGenerator(attendees, listName);
          }}
          onOpenScanner={() => setIsScannerOpen(true)}
        />
      )}

      {/* Modals */}
      <ListManager
        isOpen={isListManagerOpen}
        onClose={() => {
          setIsListManagerOpen(false);
          setSelectedTemplate(null);
        }}
        onSuccess={() => {
          setIsListManagerOpen(false);
          setSelectedTemplate(null);
        }}
        initialTemplate={selectedTemplate}
      />

      <TemplateManager
        isOpen={isTemplateManagerOpen}
        onClose={() => setIsTemplateManagerOpen(false)}
        onSuccess={() => setIsTemplateManagerOpen(false)}
        onUseTemplate={handleUseTemplate}
      />

      {isQRGeneratorOpen && (
        <QRGenerator
          isOpen={isQRGeneratorOpen}
          onClose={() => setIsQRGeneratorOpen(false)}
          attendees={qrAttendees}
          listName={qrListName}
        />
      )}

      {isScannerOpen && (
        <Scanner
          onClose={() => setIsScannerOpen(false)}
        />
      )}
    </ErrorBoundary>
  );
};

export default App;
