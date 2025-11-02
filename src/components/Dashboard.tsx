import React, { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { motion } from 'framer-motion';
import { Sparkles, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { getAllLists, getListStatistics, deleteList } from '../services/database';
import { ListStatistics } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { SkeletonCard } from './common/SkeletonLoader';
import SettingsMenu from './common/SettingsMenu';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  onCreateList: () => void;
  onOpenList: (listId: string) => void;
  onOpenTemplates: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onCreateList, onOpenList, onOpenTemplates }) => {
  const { t } = useLanguage();
  const lists = useLiveQuery(() => getAllLists());
  const [statistics, setStatistics] = useState<Record<string, ListStatistics>>({});
  const [loading, setLoading] = useState(true);
  const [deletingAll, setDeletingAll] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const loadStatistics = async () => {
      if (lists) {
        const stats: Record<string, ListStatistics> = {};
        for (const list of lists) {
          stats[list.id] = await getListStatistics(list.id);
        }
        setStatistics(stats);
        setLoading(false);
      }
    };
    loadStatistics();
  }, [lists]);

  if (loading || !lists) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-30 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-64 animate-pulse"></div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-30 transition-colors border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('app.title')}</h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">{t('app.subtitle')}</p>
            </div>
            <div className="flex items-center gap-2">
              <SettingsMenu />

              {lists && lists.length > 0 && (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  title={t('ui.deleteAllLists')}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
              
              <Button
                variant="primary"
                size="lg"
                onClick={onCreateList}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                }
              >
                {t('dashboard.createList')}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={onOpenTemplates}
                icon={<Sparkles className="w-5 h-5" />}
              >
                {t('ui.templates')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {lists.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center min-h-[60vh]"
          >
            <div className="text-center max-w-md">
              {/* Animated Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="relative mb-8"
              >
                <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl opacity-50"></div>
                <svg
                  className="mx-auto h-32 w-32 text-blue-500 dark:text-blue-400 relative z-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </motion.div>

              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  {t('dashboard.noLists')}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 px-4">
                  {t('dashboard.noListsDesc')}
                </p>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <button
                  onClick={onCreateList}
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  <svg 
                    className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>{t('dashboard.createFirst')}</span>
                  <svg 
                    className="w-5 h-5 transition-transform group-hover:translate-x-1 duration-200" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </motion.div>

              {/* Helper Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 text-sm text-gray-500 dark:text-gray-500"
              >
                💡 {t('ui.excelHelperText')}
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lists.map((list, index) => {
              const stats = statistics[list.id] || { total: 0, present: 0, absent: 0, percentage: 0 };
              
              return (
                <motion.div
                  key={list.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hoverable className="dark:bg-gray-800 dark:border dark:border-gray-700">
                    <div className="flex flex-col h-full">
                      <div className="flex items-start justify-between mb-3">
                        <h3 
                          className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1 cursor-pointer flex-1"
                          onClick={() => onOpenList(list.id)}
                        >
                          {list.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            stats.percentage >= 70 ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' :
                            stats.percentage >= 40 ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' :
                            'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                          }`}>
                            %{stats.percentage}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (window.confirm(`"${list.name}" ${t('ui.deleteListConfirm')}`)) {
                                deleteList(list.id).then(() => {
                                  toast.success(t('toast.listDeleted'));
                                }).catch(() => {
                                  toast.error(t('toast.listDeleteError'));
                                });
                              }
                            }}
                            className="p-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                            title={t('ui.deleteList')}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <p 
                        className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 cursor-pointer"
                        onClick={() => onOpenList(list.id)}
                      >
                        {list.description || t('common.noDescription')}
                      </p>

                      <div className="space-y-2 mt-auto" onClick={() => onOpenList(list.id)}>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">{t('dashboard.total')}:</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{stats.total}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">{t('dashboard.present')}:</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">{stats.present}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">{t('dashboard.absent')}:</span>
                          <span className="font-semibold text-red-600 dark:text-red-400">{stats.absent}</span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
                          <div
                            className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${stats.percentage}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
                        {t('dashboard.created')}: {new Date(list.createdAt).toLocaleDateString('tr-TR')}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {t('ui.deleteAllLists')}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {lists?.length} {t('ui.listsToDelete')}
                </p>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {t('ui.deleteAllConfirm')}
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                {t('ui.cancel')}
              </button>
              <button
                onClick={async () => {
                  setDeletingAll(true);
                  try {
                    if (lists) {
                      for (const list of lists) {
                        await deleteList(list.id);
                      }
                      toast.success(`${lists.length} ${t('toast.allListsDeleted')}`);
                    }
                  } catch (error) {
                    toast.error(t('toast.listsDeleteError'));
                  } finally {
                    setDeletingAll(false);
                    setShowDeleteConfirm(false);
                  }
                }}
                disabled={deletingAll}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {deletingAll ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    {t('ui.deleting')}
                  </>
                ) : (
                  t('ui.yesDelete')
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

