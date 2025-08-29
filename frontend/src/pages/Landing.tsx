import React from 'react';
import HabitStreak from '../components/HabitStreak';

type LandingProps = {
  selectedHabit?: string | null;
};

const Landing: React.FC<LandingProps> = ({ selectedHabit }) => {
  return (
    <main className="space-y-6 relative">
      <HabitStreak 
        currentStreak={5}
        maxStreak={12}
        lastCompletedDate={new Date(Date.now() - 24 * 60 * 60 * 1000)}
        totalCompletions={47}
      />
      
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Habit Tracker
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Welcome to your habits dashboard. View your daily progress and track your streaks.
        </p>
        
        {selectedHabit && (
          <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-4 border border-brandAccent/20">
            <p className="text-slate-700 dark:text-slate-300">
              Currently viewing: <span className="font-semibold text-brandAccent">{selectedHabit}</span>
            </p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-6 border border-brandAccent/20">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
              Quick Stats
            </h2>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <p>• Total habits tracked: 6</p>
              <p>• This week's completion rate: 85%</p>
              <p>• Longest current streak: 12 days</p>
            </div>
          </div>
          
          <div className="bg-white/50 dark:bg-slate-800/50 rounded-lg p-6 border border-brandAccent/20">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
              Today's Focus
            </h2>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <p>• Morning Run - 5km target</p>
              <p>• Read 20 mins - Chapter 4</p>
              <p>• Meditation - 10 min session</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Landing;


