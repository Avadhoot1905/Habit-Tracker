import React from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import ActivityModal from './components/ActivityModal';
import EntryViewModal from './components/EntryViewModal';
import AuthModal from './components/AuthModal';

type HabitEntry = {
  id: string;
  habitName: string;
  date: Date;
  notes?: string;
  completed: boolean;
  images?: string[];
};

type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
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
  const [user, setUser] = React.useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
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

  // Check if user is authenticated on component mount
  React.useEffect(() => {
    // For now, simulate checking if user is logged in
    // In real app, this would check localStorage, cookies, or API
    const checkAuth = () => {
      const savedUser = localStorage.getItem('habit-tracker-user');
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Error parsing saved user data:', error);
          localStorage.removeItem('habit-tracker-user');
        }
      } else {
        // Show auth modal if no user is found
        setIsAuthModalOpen(true);
      }
    };

    checkAuth();
  }, []);

  const handleSelectHabit = (habitName: string) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setSelectedHabit(habitName === selectedHabit ? null : habitName);
  };

  const handleAddActivity = () => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setSelectedEntry(null);
    setIsActivityModalOpen(true);
    setIsEntryViewModalOpen(false);
  };

  const handleEntryClick = (entry: HabitEntry) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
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
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('habit-tracker-user');
    setIsAuthModalOpen(true);
  };

  const handleCloseActivityModal = () => {
    setIsActivityModalOpen(false);
    setSelectedEntry(null);
  };

  const handleCloseEntryViewModal = () => {
    setIsEntryViewModalOpen(false);
    setSelectedEntry(null);
  };

  // Authentication handlers
  const handleSignIn = (email: string, password: string) => {
    // Mock sign in - in real app, this would call your auth API
    const mockUser: User = {
      id: '1',
      name: 'Demo User',
      email: email,
      avatar: 'https://via.placeholder.com/40',
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    localStorage.setItem('habit-tracker-user', JSON.stringify(mockUser));
  };

  const handleSignUp = (email: string, password: string, name: string) => {
    // Mock sign up - in real app, this would call your auth API
    const mockUser: User = {
      id: '1',
      name: name,
      email: email,
      avatar: 'https://via.placeholder.com/40',
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    localStorage.setItem('habit-tracker-user', JSON.stringify(mockUser));
  };

  const handleGoogleSignIn = () => {
    // Mock Google OAuth - in real app, this would redirect to Google
    alert('Google OAuth will be implemented later! For now, use email sign in.');
  };

  const handleCloseAuthModal = () => {
    // Don't allow closing if user is not authenticated
    if (!isAuthenticated) return;
    setIsAuthModalOpen(false);
  };

  // If not authenticated, show only the auth modal
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brandLight1 dark:bg-brandDark1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Habit Tracker
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Track your habits, build consistency, achieve your goals
          </p>
        </div>
        
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={handleCloseAuthModal}
          onSignIn={handleSignIn}
          onSignUp={handleSignUp}
          onGoogleSignIn={handleGoogleSignIn}
        />
      </div>
    );
  }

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


