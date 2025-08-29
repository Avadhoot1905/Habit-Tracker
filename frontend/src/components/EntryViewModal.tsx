import React from 'react';
import { FaTimes, FaEdit, FaCalendar, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

type HabitEntry = {
  id: string;
  habitName: string;
  date: Date;
  notes?: string;
  completed: boolean;
  images?: string[];
};

type EntryViewModalProps = {
  isOpen: boolean;
  onClose: () => void;
  entry: HabitEntry | null;
  onEdit: () => void;
};

const EntryViewModal: React.FC<EntryViewModalProps> = ({
  isOpen,
  onClose,
  entry,
  onEdit,
}) => {
  if (!isOpen || !entry) return null;

  const renderMarkdownContent = (text: string) => {
    // Simple markdown rendering for common elements
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded font-mono text-sm">$1</code>')
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2 text-slate-900 dark:text-white">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-4 mb-2 text-slate-900 dark:text-white">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-semibold mt-4 mb-2 text-slate-900 dark:text-white">$1</h1>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 text-slate-700 dark:text-slate-300">• $1</li>')
      .replace(/\n/g, '<br>');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Activity Entry
          </h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onEdit}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brandAccent text-white rounded-md hover:bg-brandAccent/90 transition-colors"
            >
              <FaEdit className="text-sm" />
              Edit
            </button>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2"
            >
              <FaTimes />
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          {/* Entry Header Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
            <div className="flex items-center gap-2">
              <FaCalendar className="text-brandAccent" />
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Date</div>
                <div className="font-medium text-slate-900 dark:text-white">
                  {entry.date.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600 dark:text-gray-400">Habit</div>
              <div className="font-medium text-slate-900 dark:text-white">
                {entry.habitName}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {entry.completed ? (
                <FaCheckCircle className="text-green-500" />
              ) : (
                <FaTimesCircle className="text-red-500" />
              )}
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Status</div>
                <div className={`font-medium ${entry.completed ? 'text-green-600' : 'text-red-600'}`}>
                  {entry.completed ? 'Completed' : 'Not Completed'}
                </div>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          {entry.notes && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                Notes & Details
              </h3>
              <div 
                className="prose prose-sm max-w-none bg-gray-50 dark:bg-slate-700 rounded-lg p-4"
                dangerouslySetInnerHTML={{ __html: renderMarkdownContent(entry.notes) }}
              />
            </div>
          )}

          {/* Images Section */}
          {entry.images && entry.images.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                Images ({entry.images.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {entry.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Entry image ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryViewModal;
