import React, { useState, type ChangeEvent } from "react";

const TodoList: React.FC = () => {
  const [list, setList] = useState([
    { checked: false, task: "Learn JS" },
    { checked: false, task: "Practice with projects" },
    { checked: true, task: "Learning core" },
    { checked: true, task: "Explore new things" },
  ]);

  const handleChange =
    (index: number) => (e: ChangeEvent<HTMLInputElement>) => {
      setList((prev) => {
        let updated = [...prev];
        updated[index] = {
          ...updated[index]!,
          checked: e.target.checked,
        };
        return updated;
      });
    };

  return (
    <div style={{ marginBottom: "2rem" }}>
      {list.map((t, i) => (
        <div
          key={i}
          style={{ display: "flex", alignItems: "center", gap: "2rem" }}
        >
          <input
            type="checkbox"
            checked={t.checked}
            onChange={handleChange(i)}
          />
          <p style={{ marginBottom: "2rem" }}>{t.task}</p>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
