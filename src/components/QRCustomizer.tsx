import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { Palette, Download, RefreshCw } from 'lucide-react';
import Button from './common/Button';
import Card from './common/Card';

interface QRCustomizerProps {
  data: string;
  onGenerate?: (qrDataUrl: string) => void;
  defaultName?: string;
}

const QRCustomizer: React.FC<QRCustomizerProps> = ({ 
  data, 
  onGenerate,
  defaultName = 'qr-code' 
}) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [options, setOptions] = useState({
    color: {
      dark: '#000000',
      light: '#ffffff'
    },
    width: 400,
    margin: 2,
    errorCorrectionLevel: 'M' as 'L' | 'M' | 'Q' | 'H'
  });

  const colorPresets = [
    { name: 'Klasik', dark: '#000000', light: '#ffffff' },
    { name: 'Mavi', dark: '#2563eb', light: '#eff6ff' },
    { name: 'Yeşil', dark: '#059669', light: '#d1fae5' },
    { name: 'Mor', dark: '#7c3aed', light: '#f3e8ff' },
    { name: 'Kırmızı', dark: '#dc2626', light: '#fee2e2' },
    { name: 'Turuncu', dark: '#ea580c', light: '#ffedd5' }
  ];

  useEffect(() => {
    generateQRCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, data]);

  const generateQRCode = async () => {
    try {
      const url = await QRCode.toDataURL(data, options);
      setQrCodeUrl(url);
      if (onGenerate) {
        onGenerate(url);
      }
    } catch (error) {
      console.error('QR kod oluşturma hatası:', error);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `${defaultName}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleColorChange = (preset: typeof colorPresets[0]) => {
    setOptions(prev => ({
      ...prev,
      color: {
        dark: preset.dark,
        light: preset.light
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Preview */}
      <Card className="dark:bg-gray-800 dark:border dark:border-gray-700">
        <div className="text-center">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            QR Kod Önizleme
          </h3>
          {qrCodeUrl && (
            <div className="inline-block p-4 bg-white rounded-xl shadow-lg">
              <img 
                src={qrCodeUrl} 
                alt="QR Code Preview" 
                className="max-w-full h-auto"
                style={{ width: options.width }}
              />
            </div>
          )}
          <div className="mt-4">
            <Button
              variant="primary"
              onClick={handleDownload}
              icon={<Download className="w-4 h-4" />}
            >
              QR Kodu İndir
            </Button>
          </div>
        </div>
      </Card>

      {/* Customization Options */}
      <Card className="dark:bg-gray-800 dark:border dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Özelleştirme
          </h3>
        </div>

        <div className="space-y-6">
          {/* Color Presets */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Renk Teması
            </label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => handleColorChange(preset)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    options.color.dark === preset.dark
                      ? 'border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                  title={preset.name}
                >
                  <div className="flex flex-col gap-1">
                    <div 
                      className="w-full h-6 rounded" 
                      style={{ backgroundColor: preset.dark }}
                    />
                    <div 
                      className="w-full h-6 rounded border border-gray-200 dark:border-gray-600" 
                      style={{ backgroundColor: preset.light }}
                    />
                    <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {preset.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Ön Plan Rengi
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={options.color.dark}
                  onChange={(e) => setOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, dark: e.target.value }
                  }))}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={options.color.dark}
                  onChange={(e) => setOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, dark: e.target.value }
                  }))}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="#000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Arka Plan Rengi
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={options.color.light}
                  onChange={(e) => setOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, light: e.target.value }
                  }))}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={options.color.light}
                  onChange={(e) => setOptions(prev => ({
                    ...prev,
                    color: { ...prev.color, light: e.target.value }
                  }))}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="#ffffff"
                />
              </div>
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Boyut: {options.width}px
            </label>
            <input
              type="range"
              min="200"
              max="800"
              step="50"
              value={options.width}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                width: parseInt(e.target.value)
              }))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>200px</span>
              <span>800px</span>
            </div>
          </div>

          {/* Margin */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kenar Boşluğu: {options.margin}
            </label>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={options.margin}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                margin: parseInt(e.target.value)
              }))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>Az</span>
              <span>Çok</span>
            </div>
          </div>

          {/* Error Correction Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Hata Düzeltme Seviyesi
            </label>
            <select
              value={options.errorCorrectionLevel}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                errorCorrectionLevel: e.target.value as 'L' | 'M' | 'Q' | 'H'
              }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="L">Düşük (7%)</option>
              <option value="M">Orta (15%) - Önerilen</option>
              <option value="Q">Yüksek (25%)</option>
              <option value="H">Çok Yüksek (30%)</option>
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Daha yüksek seviye, QR kodun hasara karşı daha dayanıklı olmasını sağlar
            </p>
          </div>

          {/* Reset Button */}
          <Button
            variant="secondary"
            onClick={() => setOptions({
              color: { dark: '#000000', light: '#ffffff' },
              width: 400,
              margin: 2,
              errorCorrectionLevel: 'M'
            })}
            icon={<RefreshCw className="w-4 h-4" />}
            className="w-full"
          >
            Varsayılana Sıfırla
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default QRCustomizer;

