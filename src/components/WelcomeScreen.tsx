import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  QrCode, 
  FileSpreadsheet, 
  Users, 
  BarChart3, 
  CheckCircle2,
  ArrowRight,
  Building2,
  Zap,
  Shield,
  Clock,
  Sun,
  Moon,
  Globe,
  Download,
  Smartphone,
  TrendingUp,
  CheckCircle
} from 'lucide-react';
import Button from './common/Button';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

interface WelcomeScreenProps {
  onGetStarted: () => void;
  onSkip: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted, onSkip }) => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);
  
  const features = [
    {
      icon: FileSpreadsheet,
      title: t('features.excelBased'),
      description: t('features.excelBasedDesc')
    },
    {
      icon: QrCode,
      title: t('features.qrSystem'),
      description: t('features.qrSystemDesc')
    },
    {
      icon: Users,
      title: t('features.easyManagement'),
      description: t('features.easyManagementDesc')
    },
    {
      icon: BarChart3,
      title: t('features.detailedReports'),
      description: t('features.detailedReportsDesc')
    }
  ];

  const steps = [
    {
      number: '01',
      title: t('steps.createList'),
      description: t('steps.createListDesc'),
      icon: FileSpreadsheet
    },
    {
      number: '02',
      title: t('steps.generateQR'),
      description: t('steps.generateQRDesc'),
      icon: QrCode
    },
    {
      number: '03',
      title: t('steps.takeAttendance'),
      description: t('steps.takeAttendanceDesc'),
      icon: CheckCircle2
    },
    {
      number: '04',
      title: t('steps.createReport'),
      description: t('steps.createReportDesc'),
      icon: BarChart3
    }
  ];

  const benefits = [
    { icon: Zap, text: t('benefits.fastEasy') },
    { icon: Shield, text: t('benefits.secure') },
    { icon: Clock, text: t('benefits.timeSaving') },
    { icon: Building2, text: t('benefits.enterprise') }
  ];

  const stats = [
    { value: '100%', label: t('stats.free') },
    { value: '< 2dk', label: t('stats.setup') },
    { value: '∞', label: t('stats.lists') },
    { value: '24/7', label: t('stats.access') }
  ];

  const advancedFeatures = [
    {
      icon: Download,
      title: t('advanced.multiExport'),
      description: t('advanced.multiExportDesc')
    },
    {
      icon: Smartphone,
      title: t('advanced.mobileCompatible'),
      description: t('advanced.mobileCompatibleDesc')
    },
    {
      icon: TrendingUp,
      title: t('advanced.liveStats'),
      description: t('advanced.liveStatsDesc')
    },
    {
      icon: CheckCircle,
      title: t('advanced.batchOps'),
      description: t('advanced.batchOpsDesc')
    }
  ];

  return (
    <div className="fixed inset-0 bg-gray-50 dark:bg-gray-900 z-50 overflow-y-auto transition-colors">
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar - Theme, Language & Skip */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700"
                title={theme === 'light' ? 'Koyu Tema' : 'Açık Tema'}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-gray-700" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-400" />
                )}
              </button>
              
              {/* Language Toggle */}
              <div className="relative">
                <button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className="p-2.5 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700 flex items-center gap-2"
                >
                  <Globe className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {language === 'tr' ? 'TR' : 'EN'}
                  </span>
                </button>
                
                {showLangMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
                    <div className="absolute left-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-200 dark:border-gray-700 overflow-hidden">
                      <button
                        onClick={() => {
                          setLanguage('tr');
                          setShowLangMenu(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                          language === 'tr'
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        🇹🇷 Türkçe
                      </button>
                      <button
                        onClick={() => {
                          setLanguage('en');
                          setShowLangMenu(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                          language === 'en'
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        🇬🇧 English
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            <button
              onClick={onSkip}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm font-medium"
            >
              {t('welcome.skip')} →
            </button>
          </div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" />
              {t('welcome.badge')}
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              {t('welcome.title1')}
              <span className="block text-blue-600 dark:text-blue-400">
                {t('welcome.title2')}
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              {t('welcome.description')}
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                >
                  <benefit.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={onGetStarted}
              className="text-xl px-8 py-4 shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
              icon={<ArrowRight className="w-6 h-6" />}
            >
              {t('welcome.getStarted')}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg border border-gray-100 dark:border-gray-700"
              >
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600"
              >
                <div className="w-14 h-14 bg-blue-600 dark:bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {t('steps.howItWorks')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {t('steps.howItWorksDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 h-full">
                    {/* Step Number */}
                    <div className="text-6xl font-bold text-blue-100 dark:text-blue-900/30 mb-4">
                      {step.number}
                    </div>
                    
                    {/* Icon */}
                    <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-8 h-8 text-blue-300 dark:text-blue-700" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Use Cases */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="bg-blue-600 dark:bg-blue-700 rounded-3xl p-12 text-white shadow-2xl"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('useCases.title')}
              </h2>
              <p className="text-blue-100 text-lg">
                {t('useCases.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: t('useCases.companies'), items: [t('useCases.meetingAttendance'), t('useCases.trainingTracking'), t('useCases.eventManagement')] },
                { title: t('useCases.educational'), items: [t('useCases.classAttendance'), t('useCases.seminarTracking'), t('useCases.examControl')] },
                { title: t('useCases.eventOrganizers'), items: [t('useCases.conferenceEntry'), t('useCases.workshopAttendance'), t('useCases.certificateTracking')] }
              ].map((useCase, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">{useCase.title}</h3>
                  <ul className="space-y-2">
                    {useCase.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-blue-200" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Advanced Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {t('advanced.title')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {t('advanced.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {advancedFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-center mt-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t('welcome.ready')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
              {t('welcome.readyDesc')}
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={onGetStarted}
              className="text-xl px-8 py-4 shadow-2xl hover:scale-105"
              icon={<ArrowRight className="w-6 h-6" />}
            >
              {t('welcome.startNow')}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;

