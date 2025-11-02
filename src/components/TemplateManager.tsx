import React, { useState } from 'react';
import { 
  FileText, 
  Calendar,
  Users,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import Modal from './common/Modal';

interface TemplateManagerProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onUseTemplate: (template: ListTemplate) => void;
}

interface ListTemplate {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: string;
  columns: string[];
  validityDays: number;
}

const TemplateManager: React.FC<TemplateManagerProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onUseTemplate
}) => {
  const templates: ListTemplate[] = [
    {
      id: 'meeting',
      name: 'Toplantı Yoklaması',
      description: 'Şirket toplantıları için standart yoklama listesi',
      icon: Briefcase,
      category: 'Kurumsal',
      columns: ['Ad Soyad', 'Departman', 'Email', 'Telefon'],
      validityDays: 1
    },
    {
      id: 'training',
      name: 'Eğitim Katılımı',
      description: 'Eğitim ve seminerler için katılım takibi',
      icon: GraduationCap,
      category: 'Eğitim',
      columns: ['Ad Soyad', 'Şirket', 'Pozisyon', 'Email', 'Telefon'],
      validityDays: 1
    },
    {
      id: 'event',
      name: 'Etkinlik Girişi',
      description: 'Konferans, fuar ve etkinlikler için',
      icon: Calendar,
      category: 'Etkinlik',
      columns: ['Ad Soyad', 'Kurum', 'Katılımcı Tipi', 'Email'],
      validityDays: 3
    },
    {
      id: 'course',
      name: 'Kurs Yoklaması',
      description: 'Uzun dönemli kurslar için haftalık yoklama',
      icon: GraduationCap,
      category: 'Eğitim',
      columns: ['Ad Soyad', 'Öğrenci No', 'Sınıf', 'Bölüm'],
      validityDays: 90
    },
    {
      id: 'workshop',
      name: 'Workshop Katılımı',
      description: 'Atölye çalışmaları ve grup aktiviteleri',
      icon: Users,
      category: 'Etkinlik',
      columns: ['Ad Soyad', 'Grup', 'Email', 'Uzmanlık Alanı'],
      validityDays: 1
    },
    {
      id: 'exam',
      name: 'Sınav Yoklaması',
      description: 'Sınav ve değerlendirme oturumları',
      icon: FileText,
      category: 'Eğitim',
      columns: ['Ad Soyad', 'Öğrenci No', 'Sınıf', 'Sınav Salonu'],
      validityDays: 1
    }
  ];

  const categories = Array.from(new Set(templates.map(t => t.category)));
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTemplates = selectedCategory === 'all'
    ? templates
    : templates.filter(t => t.category === selectedCategory);

  const handleUseTemplate = (template: ListTemplate) => {
    onUseTemplate(template);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Şablon Seç"
      size="xl"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <p className="text-sm text-blue-900 dark:text-blue-300">
            Hazır şablonlar ile hızlıca başlayın veya kendi özel şablonunuzu oluşturun
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Tümü
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:shadow-lg transition-all hover:border-blue-500 dark:hover:border-blue-400 cursor-pointer group"
              onClick={() => handleUseTemplate(template)}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <template.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {template.name}
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {template.category}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {template.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <FileText className="w-4 h-4" />
                  <span>{template.columns.length} sütun</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>{template.validityDays} gün geçerlilik</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap gap-1">
                  {template.columns.slice(0, 3).map((col, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded"
                    >
                      {col}
                    </span>
                  ))}
                  {template.columns.length > 3 && (
                    <span className="px-2 py-1 text-gray-500 dark:text-gray-400 text-xs">
                      +{template.columns.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              Bu kategoride şablon bulunamadı
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TemplateManager;
export type { ListTemplate };

