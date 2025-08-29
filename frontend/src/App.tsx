import React from 'react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import ActivityModal from './components/ActivityModal';

type HabitEntry = {
  id: string;
  habitName: string;
  date: Date;
  notes?: string;
  completed: boolean;
  images?: string[];
};

// These would come from your DB - habit categories/titles
const HABIT_CATEGORIES: string[] = [
  'Morning Run',
  'Read 20 mins',
  'Meditation',
  'Hydration',
  'Workout',
  'Journaling',
];

const App: React.FC = () => {
  const [selectedHabit, setSelectedHabit] = React.useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedEntry, setSelectedEntry] = React.useState<HabitEntry | null>(null);
  const [entries, setEntries] = React.useState<HabitEntry[]>([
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
  ]);

  const handleSelectHabit = (habitName: string) => {
    setSelectedHabit(habitName === selectedHabit ? null : habitName);
  };

  const handleAddActivity = () => {
    setSelectedEntry(null);
    setIsModalOpen(true);
  };

  const handleEntryClick = (entry: HabitEntry) => {
    setSelectedEntry(entry);
    setIsModalOpen(true);
  };

  const handleSaveEntry = (entryData: Omit<HabitEntry, 'id'>) => {
    const newEntry: HabitEntry = {
      id: Date.now().toString(),
      ...entryData,
    };
    setEntries(prev => [...prev, newEntry]);
  };

  const handleUpdateEntry = (id: string, entryData: Omit<HabitEntry, 'id'>) => {
    setEntries(prev => prev.map(entry => 
      entry.id === id ? { ...entry, ...entryData } : entry
    ));
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const handleLogoutClick = () => {
    // placeholder for logout action
    alert('Logout clicked');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEntry(null);
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-64 p-4 bg-brandLight2 dark:bg-brandDark2 border-r border-brandAccent">
        <Sidebar
          habits={HABIT_CATEGORIES}
          entries={entries}
          onSelectHabit={handleSelectHabit}
          onAddActivity={handleAddActivity}
          onEntryClick={handleEntryClick}
          onLogoutClick={handleLogoutClick}
        />
      </div>
      <div className="flex-1 p-6 bg-brandLight1 dark:bg-brandDark1">
        <Landing selectedHabit={selectedHabit} />
      </div>
      
      <ActivityModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveEntry}
        onUpdate={handleUpdateEntry}
        onDelete={handleDeleteEntry}
        entry={selectedEntry}
        habitCategories={HABIT_CATEGORIES}
      />
    </div>
  );
};

export default App;


