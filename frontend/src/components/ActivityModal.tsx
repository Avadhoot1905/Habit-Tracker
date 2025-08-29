import React, { useState, useEffect } from 'react';
import { FaTimes, FaUpload, FaEye, FaEyeSlash, FaMarkdown, FaTrash } from 'react-icons/fa';

type HabitEntry = {
  id: string;
  habitName: string;
  date: Date;
  notes?: string;
  completed: boolean;
  images?: string[];
};

type ActivityModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: Omit<HabitEntry, 'id'>) => void;
  onUpdate?: (id: string, entry: Omit<HabitEntry, 'id'>) => void;
  onDelete?: (id: string) => void;
  entry?: HabitEntry | null;
  habitCategories: string[];
};

const ActivityModal: React.FC<ActivityModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onUpdate,
  onDelete,
  entry,
  habitCategories,
}) => {
  const [habitName, setHabitName] = useState('');
  const [customHabitName, setCustomHabitName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [completed, setCompleted] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [isCustomHabit, setIsCustomHabit] = useState(false);

  const isEditMode = !!entry;

  useEffect(() => {
    if (entry) {
      setHabitName(entry.habitName);
      setCustomHabitName('');
      setDate(entry.date.toISOString().split('T')[0]);
      setNotes(entry.notes || '');
      setCompleted(entry.completed);
      setImages(entry.images || []);
      setIsCustomHabit(false);
    } else {
      // Reset form for new entry
      setHabitName('');
      setCustomHabitName('');
      setDate(new Date().toISOString().split('T')[0]);
      setNotes('');
      setCompleted(false);
      setImages([]);
      setImageFiles([]);
      setIsCustomHabit(false);
    }
  }, [entry]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImageFiles(prev => [...prev, ...files]);
    
    // Create preview URLs
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImages(prev => [...prev, result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const finalHabitName = isCustomHabit ? customHabitName.trim() : habitName.trim();
    if (!finalHabitName || !date) return;

    const entryData: Omit<HabitEntry, 'id'> = {
      habitName: finalHabitName,
      date: new Date(date),
      completed,
      ...(notes.trim() && { notes: notes.trim() }),
      ...(images.length > 0 && { images }),
    };

    if (isEditMode && entry) {
      onUpdate?.(entry.id, entryData);
    } else {
      onSave(entryData);
    }
    
    onClose();
  };

  const handleDelete = () => {
    if (entry && onDelete) {
      if (window.confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
        onDelete(entry.id);
        onClose();
      }
    }
  };

  const renderMarkdownPreview = (text: string) => {
    // Simple markdown rendering for common elements
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 rounded">$1</code>')
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-4 mb-2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-semibold mt-4 mb-2">$1</h1>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4">• $1</li>')
      .replace(/\n/g, '<br>');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {isEditMode ? 'Edit Activity Entry' : 'Add New Activity'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2"
          >
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
          {/* Basic Info Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Habit Category *
              </label>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="existingHabit"
                    checked={!isCustomHabit}
                    onChange={() => setIsCustomHabit(false)}
                    className="text-brandAccent focus:ring-brandAccent"
                  />
                  <label htmlFor="existingHabit" className="text-sm text-slate-700 dark:text-slate-300">
                    Choose existing
                  </label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="customHabit"
                    checked={isCustomHabit}
                    onChange={() => setIsCustomHabit(true)}
                    className="text-brandAccent focus:ring-brandAccent"
                  />
                  <label htmlFor="customHabit" className="text-sm text-slate-700 dark:text-slate-300">
                    Create new
                  </label>
                </div>
              </div>

              {!isCustomHabit ? (
                <select
                  value={habitName}
                  onChange={(e) => setHabitName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brandAccent mt-2"
                  required
                >
                  <option value="">Select a habit...</option>
                  {habitCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={customHabitName}
                  onChange={(e) => setCustomHabitName(e.target.value)}
                  placeholder="Enter new habit name..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brandAccent mt-2"
                  required
                />
              )}
            </div>
            
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Date *
              </label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brandAccent"
                required
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={completed}
                  onChange={(e) => setCompleted(e.target.checked)}
                  className="rounded border-gray-300 text-brandAccent focus:ring-brandAccent"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Completed
                </span>
              </label>
              
              {isEditMode && onDelete && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                >
                  <FaTrash className="text-xs" />
                  <span className="text-sm">Delete</span>
                </button>
              )}
            </div>
          </div>

          {/* Notes Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Notes & Details
              </label>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <FaMarkdown className="text-xs" />
                  Markdown supported
                </span>
                <button
                  type="button"
                  onClick={() => setIsPreviewMode(!isPreviewMode)}
                  className="text-xs text-brandAccent hover:text-brandAccent/80 flex items-center gap-1"
                >
                  {isPreviewMode ? <FaEyeSlash /> : <FaEye />}
                  {isPreviewMode ? 'Edit' : 'Preview'}
                </button>
              </div>
            </div>
            
            {isPreviewMode ? (
              <div 
                className="w-full min-h-[200px] p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-slate-700 text-slate-900 dark:text-white prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: renderMarkdownPreview(notes) }}
              />
            ) : (
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brandAccent font-mono text-sm"
                placeholder="Write your notes here... Markdown is supported!

**Bold text**
*Italic text*
`code snippets`
### Headers
- Bullet points

You can also add images below!"
              />
            )}
          </div>

          {/* Image Upload Section */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Images
            </label>
            
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="imageUpload"
              />
              <label
                htmlFor="imageUpload"
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-brandAccent text-white rounded-md hover:bg-brandAccent/90"
              >
                <FaUpload />
                Upload Images
              </label>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Drag and drop images here or click to browse
              </p>
            </div>

            {/* Image Previews */}
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-brandAccent text-white rounded-md hover:bg-brandAccent/90"
            >
              {isEditMode ? 'Update Entry' : 'Save Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ActivityModal;
