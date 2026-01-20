import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Task from './components/Tasklist'
import { Route, Routes ,useLocation} from 'react-router-dom'
import Dashbord from './components/Dashbord'
import Tasklist from './components/Tasklist'
import Createtask from './components/Createtask'
import Nav from './components/Nav'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const location=useLocation()

  const hideNav=location.pathname==="/login"

  // ✅ State to hold all tasks
  const [tasks, setTasks] = useState([]);

  // ✅ Function to add a new task
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  // ✅ 3. Complete a task
  const handleCompleteTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: "Completed" } : task
      )
    );
  };

  // ✅ 4. Delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };


  return (
    <>
    <div className='part'>
      {!hideNav && (
    <div className='part1'>
      
     <Nav/>
     </div>
      )}
     <div className='part2'>
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={<ProtectedRoute><Dashbord/></ProtectedRoute>}/>
      <Route path="/tasklist" element={<Tasklist tasks={tasks}                 // ✅ pass tasks here
              onComplete={handleCompleteTask}
              onDelete={handleDeleteTask}/>} />
      <Route path="/createtask" element={<Createtask onAdd={handleAddTask}/>}/>
    </Routes>
    </div>
    </div>
    </>
  )
}

export default App
