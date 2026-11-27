import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  Pencil,
  Moon,
  Sun,
} from "lucide-react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useTheme } from "./hooks/useTheme";
import { Background } from "./components/Background";
import { HabitGrid } from "./components/HabitGrid";
import { HabitEditor } from "./components/HabitEditor";
import { DailyChart } from "./components/DailyChart";
import { DefaultHabits } from "./defaultHabits";
import { getDaysInMonth, getMonthName } from "./dates";
import { getDailyCounts } from "./stats";
import type { Completions, Habit } from "./types";
import "./App.css";

function App() {
  const [completions, setCompletions] = useLocalStorage<Completions>(
    "completions",
    {}
  );
  const [habits, setHabits] = useLocalStorage<Habit[]>(
    "habits",
    DefaultHabits
  );
  const [editing, setEditing] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const days = getDaysInMonth(year, month);
  const chartData = getDailyCounts(days, completions);

  function handleToggle(dayKey: string, habitId: string) {
    const current = completions[dayKey] || [];
    let updated: string[];

    if (current.includes(habitId)) {
      updated = current.filter(function (id) {
        return id !== habitId;
      });
    } else {
      updated = current.concat(habitId);
    }

    const newCompletions: Completions = { ...completions };
    newCompletions[dayKey] = updated;
    setCompletions(newCompletions);
  }

  function goPrev() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function goNext() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  function goToday() {
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  }

  return (
    <>
      <Background />

      <div className="app">
        <div className="top-bar">
          <h1 className="app-title">Habit Tracker</h1>

          <div className="month-nav">
            <button
              className="icon-btn"
              onClick={goPrev}
              aria-label="Previous month"
              title="Previous month"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="month-center">
              <strong className="month-name">
                {getMonthName(year, month)}
              </strong>
              <button className="today-btn" onClick={goToday}>
                <CalendarCheck size={14} />
                Today
              </button>
            </div>

            <button
              className="icon-btn"
              onClick={goNext}
              aria-label="Next month"
              title="Next month"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="top-actions">
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              className="edit-btn"
              onClick={function () {
                setEditing(true);
              }}
            >
              <Pencil size={15} />
              Edit habits
            </button>
          </div>
        </div>

        <div className="card">
          <HabitGrid
            habits={habits}
            days={days}
            completions={completions}
            onToggle={handleToggle}
          />
        </div>

        <div className="card">
          <h2 className="section-title">Daily progress</h2>
          <DailyChart data={chartData} maxValue={habits.length} />
        </div>
      </div>

      {editing && (
        <HabitEditor
          habits={habits}
          onChange={setHabits}
          onClose={function () {
            setEditing(false);
          }}
        />
      )}
    </>
  );
}

export default App;