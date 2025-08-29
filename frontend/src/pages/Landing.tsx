import React, { useState, useRef, useEffect } from 'react';
import HabitStreak from '../components/HabitStreak';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type LandingProps = {
  selectedHabit: string | null;
};

const Landing: React.FC<LandingProps> = ({ selectedHabit }) => {
  const [todayFocus, setTodayFocus] = useState('Complete morning routine and read for 30 minutes');
  const [isEditingFocus, setIsEditingFocus] = useState(false);
  const [editFocusValue, setEditFocusValue] = useState(todayFocus);
  const focusInputRef = useRef<HTMLInputElement>(null);

  // Sample data for the line chart - this would come from your actual habit data
  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Completed Habits',
        data: [3, 5, 4, 6, 7, 5, 4],
        borderColor: '#57CC99',
        backgroundColor: 'rgba(87, 204, 153, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Total Habits',
        data: [5, 5, 5, 5, 5, 5, 5],
        borderColor: '#22577A',
        backgroundColor: 'rgba(34, 87, 122, 0.1)',
        tension: 0.4,
        fill: false,
        borderDash: [5, 5],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#22577A',
          font: {
            size: 12,
          },
        },
      },
      title: {
        display: true,
        text: 'Weekly Habit Progress',
        color: '#22577A',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 8,
        ticks: {
          color: '#22577A',
          stepSize: 1,
        },
        grid: {
          color: 'rgba(34, 87, 122, 0.1)',
        },
      },
      x: {
        ticks: {
          color: '#22577A',
        },
        grid: {
          color: 'rgba(34, 87, 122, 0.1)',
        },
      },
    },
    elements: {
      point: {
        backgroundColor: '#57CC99',
        borderColor: '#22577A',
        borderWidth: 2,
        radius: 4,
        hoverRadius: 6,
      },
    },
  };

  useEffect(() => {
    if (isEditingFocus && focusInputRef.current) {
      focusInputRef.current.focus();
      focusInputRef.current.select();
    }
  }, [isEditingFocus]);

  const handleFocusEdit = () => {
    setIsEditingFocus(true);
    setEditFocusValue(todayFocus);
  };

  const handleFocusSave = () => {
    if (editFocusValue.trim()) {
      setTodayFocus(editFocusValue.trim());
    }
    setIsEditingFocus(false);
  };

  const handleFocusCancel = () => {
    setEditFocusValue(todayFocus);
    setIsEditingFocus(false);
  };

  const handleFocusKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleFocusSave();
    } else if (e.key === 'Escape') {
      handleFocusCancel();
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {selectedHabit 
              ? `Let's focus on "${selectedHabit}" today!` 
              : 'Ready to build some amazing habits today?'
            }
          </p>
        </div>

        {/* Quick Stats and Today's Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Stats */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Quick Stats
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-brandAccent">7</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Current Streak</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brandLight2 dark:text-brandDark2">12</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Best Streak</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brandAccent">45</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Total Completions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brandLight2 dark:text-brandDark2">85%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Today's Focus */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
              Today's Focus
            </h2>
            {isEditingFocus ? (
              <div className="space-y-3">
                <input
                  ref={focusInputRef}
                  type="text"
                  value={editFocusValue}
                  onChange={(e) => setEditFocusValue(e.target.value)}
                  onKeyDown={handleFocusKeyDown}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brandAccent"
                  placeholder="What's your focus today?"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleFocusSave}
                    className="px-3 py-1 bg-brandAccent text-white text-sm rounded-md hover:bg-brandAccent/90"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleFocusCancel}
                    className="px-3 py-1 bg-gray-500 text-white text-sm rounded-md hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {todayFocus}
                </p>
                <button
                  onClick={handleFocusEdit}
                  className="text-brandAccent hover:text-brandAccent/80 text-sm font-medium"
                >
                  Edit Focus
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Habit Streak and Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Habit Streak Card */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-full">
              <HabitStreak
                currentStreak={7}
                maxStreak={12}
                lastCompletedDate={new Date()}
                totalCompletions={45}
              />
            </div>
          </div>

          {/* Chart Section */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="h-80">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;


