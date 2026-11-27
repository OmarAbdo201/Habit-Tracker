import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import type { Habit } from "../types";
import "./HabitEditor.css";

type HabitEditorProps = {
  habits: Habit[];
  onChange: (habits: Habit[]) => void;
  onClose: () => void;
};

export function HabitEditor(props: HabitEditorProps) {
  const { habits, onChange, onClose } = props;
  const [newName, setNewName] = useState("");

  function handleRename(id: string, name: string) {
    const updated = habits.map(function (habit) {
      if (habit.id === id) {
        return { ...habit, name: name };
      }
      return habit;
    });
    onChange(updated);
  }

  function handleDelete(id: string) {
    const updated = habits.filter(function (habit) {
      return habit.id !== id;
    });
    onChange(updated);
  }

  function handleAdd() {
    const name = newName.trim();
    if (name === "") {
      return;
    }

    const newHabit: Habit = { id: "h" + Date.now(), name: name };
    onChange(habits.concat(newHabit));
    setNewName("");
  }

  return (
    <div className="editor-overlay" onClick={onClose}>
      <div
        className="editor-box"
        onClick={function (e) {
          e.stopPropagation();
        }}
      >
        <div className="editor-head">
          <h2 className="editor-title">Edit habits</h2>
          <button className="editor-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="editor-list">
          {habits.map(function (habit) {
            return (
              <div className="editor-row" key={habit.id}>
                <input
                  className="editor-input"
                  value={habit.name}
                  onChange={function (e) {
                    handleRename(habit.id, e.target.value);
                  }}
                />
                <button
                  className="editor-delete"
                  onClick={function () {
                    handleDelete(habit.id);
                  }}
                  aria-label={"Delete " + habit.name}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="editor-row">
          <input
            className="editor-input"
            placeholder="New habit..."
            value={newName}
            onChange={function (e) {
              setNewName(e.target.value);
            }}
            onKeyDown={function (e) {
              if (e.key === "Enter") {
                handleAdd();
              }
            }}
          />
          <button className="editor-add" onClick={handleAdd}>
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}