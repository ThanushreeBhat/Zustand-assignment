import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddTask from "./pages/AddTask";
import TaskList from "./pages/TaskList";
import TaskSummary from "./pages/TaskSummary";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<AddTask />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/summary" element={<TaskSummary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;