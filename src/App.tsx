import React, { useState } from "react";
import "./App.css";

//bai1//
type DisplayNumberProps = {
  number: number;
};

function DisplayNumber({ number }: DisplayNumberProps) {
  return <h2>giá trị hiện tại: {number}</h2>;
}

function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <div style={{ marginBottom: 40 }}>
      <h1>Bài 1: Bộ đếm</h1>
      <DisplayNumber number={count} />
      <div className="button-group">
        <button className="btn minus" onClick={() => setCount(count - 1)}>
          -
        </button>
        <button className="btn plus" onClick={() => setCount(count + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

//bai2//
type TodoItemProps = {
  task: string;
};

function TodoItem({ task }: TodoItemProps) {
  return <li>{task}</li>;
}

function TodoList() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const handleAdd = () => {
    if (input.trim() !== "") {
      setTasks([...tasks, input.trim()]);
      setInput("");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px 0" }}>
      <h1>Bài 2: Danh sách công việc</h1>
      <h2>Nhập công việc</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nhập công việc"
          style={{ flex: 1, padding: 8 }}
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>
      <ul style={{ marginTop: 24 }}>
        {tasks.map((task, idx) => (
          <TodoItem key={idx} task={task} />
        ))}
      </ul>
    </div>
  );
}

//bai3//
const COLORS = ["red", "green", "blue", "yellow"];

type ColorBoxProps = {
  color: string;
};

function ColorBox({ color }: ColorBoxProps) {
  return (
    <div
      style={{
        width: 200,
        height: 100,
        background: color || "white",
        margin: "16px 0",
        border: "2px solid #333",
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
    </div>
  );
}

function ColorChanger() {
  const [color, setColor] = useState<string>("");

  return (
    <div style={{ margin: "40px 0" }}>
      <h1>Bài 3: Ứng dụng đổi màu nền</h1>
      <div style={{ display: "flex", gap: 8 }}>
        {COLORS.map((c) => (
          <button
            key={c}
            style={{
              padding: "8px 16px",
              background: "#f5f5f5",
              color: "#333",
              border: "1px solid #888",
              borderRadius: 4,
              cursor: "pointer",
              fontWeight: color === c ? "bold" : "normal",
              outline: color === c ? "2px solid #333" : "none",
            }}
            onClick={() => setColor(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <ColorBox color={color} />
    </div>
  );
}
// bai4//
type Student = {
  name: string;
  age: number;
  className: string;
};

type StudentCardProps = {
  student: Student;
};

function StudentCard({ student }: StudentCardProps) {
  const [showDetail, setShowDetail] = useState(true);

  return (
    <div
      style={{
        border: "1px solid #888",
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        maxWidth: 300,
        background: "#fafafa",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: 18 }}>{student.name}</div>
      <button
        style={{ margin: "8px 0" }}
        onClick={() => setShowDetail((prev) => !prev)}
      >
        {showDetail ? "Ẩn chi tiết" : "Xem chi tiết"}
      </button>
      {showDetail && (
        <div>
          Tuổi: {student.age} - Lớp: {student.className}
        </div>
      )}
    </div>
  );
}

function StudentList() {
  const students: Student[] = [
    { name: "Nguyễn Văn A", age: 20, className: "CNTT1" },
    { name: "Trần Thị B", age: 21, className: "CNTT2" },
    { name: "Lê Văn C", age: 19, className: "CNTT3" },
  ];

  return (
    <div style={{ margin: "40px 0" }}>
      <h1>Bài 4: Thẻ thông tin sinh viên</h1>
      {students.map((student, idx) => (
        <StudentCard key={idx} student={student} />
      ))}
    </div>
  );
}

//bai5//
type ClockDisplayProps = {
  time: Date;
};

function ClockDisplay({ time }: ClockDisplayProps) {
  
  const pad = (n: number) => n.toString().padStart(2, "0");
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  return (
    <div style={{ fontSize: 32, fontWeight: "bold", margin: "16px 0" }}>
      {timeStr}
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState<Date>(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ margin: "40px 0" }}>
      <h1>Bài 5: Đồng hồ</h1>
      <ClockDisplay time={now} />
    </div>
  );
}

function App() {
  return (
    <div>
      <Counter />
      <TodoList />
      <ColorChanger />
      <StudentList />
      <Clock />
    </div>
  );
}

export default App;

