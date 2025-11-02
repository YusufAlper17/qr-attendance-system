import React from 'react';

interface SkeletonLoaderProps {
  variant?: 'card' | 'text' | 'circle' | 'rectangle';
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  variant = 'rectangle',
  width = '100%',
  height = '20px',
  className = '',
  count = 1
}) => {
  const baseClasses = 'animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-[length:200%_100%]';
  
  const variantClasses = {
    card: 'rounded-xl',
    text: 'rounded',
    circle: 'rounded-full',
    rectangle: 'rounded-lg'
  };

  const skeletonStyle = {
    width,
    height,
    animation: 'shimmer 1.5s infinite'
  };

  const skeletons = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={skeletonStyle}
    />
  ));

  return count > 1 ? <div className="space-y-3">{skeletons}</div> : <>{skeletons}</>;
};

// Skeleton Card Component for Dashboard
export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border dark:border-gray-700">
      <div className="flex items-start justify-between mb-3">
        <SkeletonLoader variant="text" width="60%" height="24px" />
        <SkeletonLoader variant="circle" width="40px" height="40px" />
      </div>
      <SkeletonLoader variant="text" width="80%" height="16px" className="mb-4" />
      <div className="space-y-2">
        <SkeletonLoader variant="text" width="100%" height="14px" />
        <SkeletonLoader variant="text" width="100%" height="14px" />
        <SkeletonLoader variant="text" width="100%" height="14px" />
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <SkeletonLoader variant="text" width="40%" height="12px" />
      </div>
    </div>
  );
};

// Skeleton Table Row
export const SkeletonTableRow: React.FC<{ columns?: number }> = ({ columns = 5 }) => {
  return (
    <tr className="border-b border-gray-200 dark:border-gray-700">
      {Array.from({ length: columns }).map((_, index) => (
        <td key={index} className="px-6 py-4">
          <SkeletonLoader variant="text" width="80%" height="16px" />
        </td>
      ))}
    </tr>
  );
};

export default SkeletonLoader;

