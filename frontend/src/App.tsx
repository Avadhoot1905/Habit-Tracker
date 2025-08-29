import React from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import ActivityModal from './components/ActivityModal';
import EntryViewModal from './components/EntryViewModal';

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
  const [isActivityModalOpen, setIsActivityModalOpen] = React.useState(false);
  const [isEntryViewModalOpen, setIsEntryViewModalOpen] = React.useState(false);
  const [selectedEntry, setSelectedEntry] = React.useState<HabitEntry | null>(null);
  const [entries, setEntries] = React.useState<HabitEntry[]>([
    {
      id: '1',
      habitName: 'Morning Run',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
      notes: 'Ran 5km in the park, felt great! **Strong performance** today.',
      completed: true,
    },
    {
      id: '2',
      habitName: 'Read 20 mins',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
      notes: 'Read chapter 3 of React book. Learning about `hooks` and state management.',
      completed: true,
    },
    {
      id: '3',
      habitName: 'Morning Run',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      notes: 'Quick 3km run before work. *Felt a bit tired* but pushed through.',
      completed: true,
    },
    {
      id: '4',
      habitName: 'Read 20 mins',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      notes: 'Continued with chapter 2. ### Key Takeaways:\n- Component lifecycle\n- Props vs state\n- Event handling',
      completed: false,
    },
    {
      id: '5',
      habitName: 'Meditation',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      notes: '10 min breathing exercise. Very peaceful session.',
      completed: true,
    },
  ]);

  const handleSelectHabit = (habitName: string) => {
    setSelectedHabit(habitName === selectedHabit ? null : habitName);
  };

  const handleAddActivity = () => {
    setSelectedEntry(null);
    setIsActivityModalOpen(true);
    setIsEntryViewModalOpen(false);
  };

  const handleEntryClick = (entry: HabitEntry) => {
    setSelectedEntry(entry);
    setIsEntryViewModalOpen(true);
    setIsActivityModalOpen(false);
  };

  const handleEditEntry = () => {
    if (selectedEntry) {
      setIsEntryViewModalOpen(false);
      setIsActivityModalOpen(true);
    }
  };

  const handleSaveEntry = (entryData: Omit<HabitEntry, 'id'>) => {
    const newEntry: HabitEntry = {
      id: Date.now().toString(),
      ...entryData,
    };
    setEntries(prev => [...prev, newEntry]);
    setIsActivityModalOpen(false);
  };

  const handleUpdateEntry = (id: string, entryData: Omit<HabitEntry, 'id'>) => {
    setEntries(prev => prev.map(entry => 
      entry.id === id ? { ...entry, ...entryData } : entry
    ));
    setIsActivityModalOpen(false);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
    setIsActivityModalOpen(false);
  };

  const handleLogoutClick = () => {
    // placeholder for logout action
    alert('Logout clicked');
  };

  const handleCloseActivityModal = () => {
    setIsActivityModalOpen(false);
    setSelectedEntry(null);
  };

  const handleCloseEntryViewModal = () => {
    setIsEntryViewModalOpen(false);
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
        <Home selectedHabit={selectedHabit} />
      </div>
      
      {/* Activity Modal for adding/editing entries */}
      <ActivityModal
        isOpen={isActivityModalOpen}
        onClose={handleCloseActivityModal}
        onSave={handleSaveEntry}
        onUpdate={handleUpdateEntry}
        onDelete={handleDeleteEntry}
        entry={selectedEntry}
        habitCategories={HABIT_CATEGORIES}
      />

      {/* Entry View Modal for viewing existing entries */}
      <EntryViewModal
        isOpen={isEntryViewModalOpen}
        onClose={handleCloseEntryViewModal}
        entry={selectedEntry}
        onEdit={handleEditEntry}
      />
    </div>
  );
};

export default App;


