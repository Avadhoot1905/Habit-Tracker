import React from 'react';

type HabitStreakProps = {
  currentStreak: number;
  maxStreak: number;
  lastCompletedDate?: Date;
  totalCompletions: number;
};

const HabitStreak: React.FC<HabitStreakProps> = ({
  currentStreak,
  maxStreak,
  lastCompletedDate,
  totalCompletions,
}) => {
  // Generate last 7 days of dots
  const generateWeekDots = () => {
    const dots = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Check if this date was completed
      const isCompleted = lastCompletedDate && 
        date.toDateString() === lastCompletedDate.toDateString();
      
      // Check if it's today
      const isToday = date.toDateString() === today.toDateString();
      
      let dotColor = 'bg-gray-300 dark:bg-gray-600'; // Not completed
      
      if (isCompleted) {
        dotColor = 'bg-brandAccent'; // Completed
      } else if (isToday) {
        dotColor = 'bg-brandLight2 dark:bg-brandDark2'; // Today
      }
      
      dots.push(
        <div
          key={i}
          className={`w-3 h-3 rounded-full ${dotColor} transition-colors duration-200`}
          title={`${date.toLocaleDateString()}: ${isCompleted ? 'Completed' : 'Not completed'}`}
        />
      );
    }
    
    return dots;
  };

  return (
    <div className="absolute top-4 right-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col items-center space-y-3">
        <div className="text-center">
          <div className="text-2xl font-bold text-brandAccent">{currentStreak}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Current Streak</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-semibold text-brandLight2 dark:text-brandDark2">{maxStreak}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Best Streak</div>
        </div>
        
        <div className="text-center">
          <div className="text-sm font-medium text-slate-700 dark:text-slate-300">{totalCompletions}</div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Total Completions</div>
        </div>
        
        <div className="flex space-x-1">
          {generateWeekDots()}
        </div>
        
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Last 7 days
        </div>
      </div>
    </div>
  );
};

export default HabitStreak;
