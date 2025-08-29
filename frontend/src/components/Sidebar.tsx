
import React from 'react';
import { FaSignOutAlt, FaBookmark, FaPlus } from 'react-icons/fa';
import { FaSun, FaMoon } from 'react-icons/fa6';
import { useTheme } from '../hooks/useTheme';

type HabitEntry = {
  id: string;
  habitName: string;
  date: Date;
  notes?: string;
  completed: boolean;
};

type SidebarProps = {
  habits: string[];
  onSelectHabit?: (habit: string) => void;
  onAddActivity?: () => void;
  onLogoutClick?: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({
  habits,
  onSelectHabit,
  onAddActivity,
  onLogoutClick,
}) => {
  const [theme, toggleTheme] = useTheme();

  // Dummy data for demonstration - this would come from DB
  const dummyEntries: HabitEntry[] = [
    {
      id: '1',
      habitName: 'Morning Run',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
      notes: 'Ran 5km in the park, felt great!',
      completed: true,
    },
    {
      id: '2',
      habitName: 'Read 20 mins',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
      notes: 'Read chapter 3 of React book',
      completed: true,
    },
    {
      id: '3',
      habitName: 'Morning Run',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      notes: 'Quick 3km run before work',
      completed: true,
    },
    {
      id: '4',
      habitName: 'Read 20 mins',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      notes: 'Continued with chapter 2',
      completed: false,
    },
    {
      id: '5',
      habitName: 'Meditation',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      notes: '10 min breathing exercise',
      completed: true,
    },
  ];

  const groupEntriesByDate = (entries: HabitEntry[]) => {
    const groups: { [key: string]: HabitEntry[] } = {};
    
    entries.forEach(entry => {
      const dateKey = entry.date.toDateString();
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(entry);
    });
    
    return Object.entries(groups)
      .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime());
  };

  const getRelativeDate = (date: Date): string => {
    const today = new Date();
    const diffTime = today.getTime() - date.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays === 2) return 'Day before yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const groupedEntries = groupEntriesByDate(dummyEntries);

  return (
    <aside className="h-full flex flex-col gap-4">
      <div className="flex-none space-y-2">
        <button
          type="button"
          className="w-full inline-flex items-center justify-between py-2 px-3 border border-brandAccent rounded bg-transparent text-brandAccent hover:bg-brandAccent hover:text-white"
          onClick={toggleTheme}
        >
          <span className="inline-flex items-center gap-2">
            {theme === 'dark' ? <FaMoon /> : <FaSun />}
            <span>Theme</span>
          </span>
          <span className="text-xs opacity-80">{theme}</span>
        </button>
        
        <button
          type="button"
          className="w-full inline-flex items-center gap-2 py-2 px-3 border border-brandAccent rounded bg-brandAccent text-white hover:bg-brandAccent/90"
          onClick={onAddActivity}
        >
          <FaPlus />
          <span>Add New Activity</span>
        </button>
      </div>
      
      <div className="flex-1 overflow-auto space-y-4">
        {groupedEntries.map(([dateKey, entries]) => (
          <div key={dateKey} className="space-y-2">
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 border-b border-gray-200 dark:border-gray-700 pb-1">
              {getRelativeDate(new Date(dateKey))}
            </h3>
            <div className="space-y-2 pl-2">
              {entries.map(entry => (
                <div 
                  key={entry.id}
                  className={`p-3 rounded-lg border-l-2 text-xs ${
                    entry.completed 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-400' 
                      : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-slate-900 dark:text-white text-xs">
                      {entry.habitName}
                    </h4>
                    <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${
                      entry.completed 
                        ? 'bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200' 
                        : 'bg-yellow-100 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200'
                    }`}>
                      {entry.completed ? '✓' : '○'}
                    </span>
                  </div>
                  {entry.notes && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-tight">
                      {entry.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex-none mt-auto">
        <button
          type="button"
          className="w-full inline-flex items-center gap-2 py-2 px-3 border border-brandAccent rounded bg-transparent text-brandAccent hover:bg-brandAccent hover:text-white"
          onClick={onLogoutClick}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;


