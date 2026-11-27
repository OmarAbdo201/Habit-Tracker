import { useEffect, useRef } from "react";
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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLTableCellElement>(null);

  useEffect(
    function () {
      const wrapper = wrapperRef.current;
      const todayCell = todayRef.current;

      if (wrapper && todayCell && wrapper.scrollWidth > wrapper.clientWidth) {
        wrapper.scrollLeft =
          todayCell.offsetLeft - wrapper.clientWidth / 2 + todayCell.offsetWidth / 2;
      }
    },
    [days]
  );

  return (
    <div className="grid-wrapper" ref={wrapperRef}>
      <table className="habit-table">
        <thead>
          <tr>
            <th className="habit-name">Habit</th>
            {days.map(function (day) {
              const isToday = day === todayKey;
              const cls = isToday ? "day-head today" : "day-head";
              return (
                <th
                  key={day}
                  className={cls}
                  ref={isToday ? todayRef : undefined}
                >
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