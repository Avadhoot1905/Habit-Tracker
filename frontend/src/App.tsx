import React from 'react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';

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

  const handleSelectHabit = (habitName: string) => {
    setSelectedHabit(habitName === selectedHabit ? null : habitName);
  };

  const handleAddActivity = () => {
    // placeholder for adding new activity
    alert('Add New Activity clicked - this would open a form or modal');
  };

  const handleLogoutClick = () => {
    // placeholder for logout action
    alert('Logout clicked');
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-64 p-4 bg-brandLight2 dark:bg-brandDark2 border-r border-brandAccent">
        <Sidebar
          habits={HABIT_CATEGORIES}
          onSelectHabit={handleSelectHabit}
          onAddActivity={handleAddActivity}
          onLogoutClick={handleLogoutClick}
        />
      </div>
      <div className="flex-1 p-6 bg-brandLight1 dark:bg-brandDark1">
        <Landing selectedHabit={selectedHabit} />
      </div>
    </div>
  );
};

export default App;


