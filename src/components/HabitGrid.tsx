import type { Habit, Completions } from "../types";
import { toKey } from "../dates";
import "./HabitGrid.css";

type HabitGridProps = {
  habits: Habit[];
  days: string[];
  completions: Completions;
  onToggle: (dayKey: string, habitId: string) => void;
};

export function HabitGrid(props: HabitGridProps) {
  const { habits, days, completions, onToggle } = props;

  const todayKey = toKey(new Date());

  return (
    <div className="grid-wrapper">
      <table className="habit-table">
        <thead>
          <tr>
            <th className="habit-name">Habit</th>
            {days.map(function (day) {
              const cls = day === todayKey ? "day-head today" : "day-head";
              return (
                <th key={day} className={cls}>
                  {day.slice(8)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {habits.map(function (habit) {
            return (
              <tr key={habit.id}>
                <th className="habit-name">{habit.name}</th>
                {days.map(function (day) {
                  const doneList = completions[day] || [];
                  const isDone = doneList.includes(habit.id);
                  const tdClass = day === todayKey ? "today" : "";
                  const btnClass = isDone ? "cell-btn done" : "cell-btn";

                  return (
                    <td key={day} className={tdClass}>
                      <button
                        className={btnClass}
                        onClick={function () {
                          onToggle(day, habit.id);
                        }}
                      >
                        {isDone ? "X" : "•"}
                      </button>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}