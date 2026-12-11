import './App.css'
import {useEffect, useState} from 'react'
import LoginForm from "./components/auth/LoginForm.jsx";
import TaskItem from "./components/task/TaskItem.jsx";
import AddTaskForm from "./components/task/AddTaskForm.jsx";
import {deleteTask, getTasks, createTask, editTask} from "./api/taskApi.js";
import {getCurrentUser} from "./api/userApi.js";
import RegisterForm from "./components/auth/RegisterForm.jsx";
import Welcome from "./components/user/Welcome.jsx";
import {currentUserChangePassword, currentUserUpdateUsername} from "./api/userApi.js";
import {Routes, Route, Navigate, Link, useLocation} from "react-router-dom";
import AdminPanel from "./pages/AdminPanel.jsx";
import {logIn, registerUser} from "./api/authApi.js"

function Header({appName}) {
   return(
       <h1>{appName}</h1>
   )
}

function Logout({onLogout}) {
    return(
        <button onClick={onLogout}>Logout</button>
    )
}
function App() {
    const location = useLocation()
    const [loggedIn, setLoggedIn] = useState(localStorage.getItem("token") !== null);
    const [tasks, setTasks] = useState([])
    const [showAddTask, setShowAddTask] = useState(false)
    const [currentUser, setCurrentUser]= useState(null)
    const [isRegistered, setIsRegistered] = useState(true)
    const [userLoading, setUserLoading] = useState(loggedIn)

    const handleLogout = ()=>{
        setLoggedIn(false)
        localStorage.removeItem("token")
        setTasks([])
        setCurrentUser(null)
        setUserLoading(false)
    }
    useEffect(() => {
        if(!loggedIn){
            return
        }
        const loadCurrentUser = async ()=>{
            try {
                const result = await getCurrentUser()
                if(result.status===401){
                    handleLogout()
                    return
                }
                if(!result.ok) return
                setCurrentUser(result.data)

            }
            catch (error){
                console.log("Failed to load current user:", error)
            }
            finally {
                setUserLoading(false)
            }

        }
        loadCurrentUser()

    }, [loggedIn])
    useEffect(() => {
        if (!loggedIn || location.pathname !== "/") return
        const loadTasks = async () => {
            try {
                const result = await getTasks()

                if (result.status === 401) {
                    handleLogout()
                    return
                }

                if (!result.ok) return

                setTasks(result.data)

            } catch (error) {
                console.error("Failed to load tasks:", error)
            }
        }
        loadTasks()

    }, [loggedIn, location.pathname])
const appName = "TaskItem Manager";
const updateTask = async (updatedTask, id)=>{
    const result = await editTask(updatedTask, id)
    if(result.status===401){
        handleLogout()
        return
    }
    if(!result.ok) return
    setTasks(prev =>prev.map(task => task.taskId === result.data.taskId ? result.data: task))
}
const updatePassword = async (oldPassword, newPassword) =>{
    try {
        const result = await currentUserChangePassword(oldPassword, newPassword)
        if(result.status===401){
            handleLogout()
            return false
        }
        if(!result.ok) {
            console.log("Password change failed")
            return false
        }
        return true
    }
    catch (error) {
        console.error("Change password failed", error)
        return false
    }

}
const updateUsername = async (username)=>{
    try {
        const result = await currentUserUpdateUsername(username)
        if(result.status===401){
            handleLogout()
            return false
        }
        if(!result.ok){
            console.log("Username change failed")
            return false
        }
        return true
    }
    catch (error) {
        console.error("Username change failed", error)
        return false
    }
}
const handleLogin = async (username, password) =>{
    try {
        const result = await logIn(username, password)
        if(!result.ok) return false
        localStorage.setItem("token", result.data.token)
        setLoggedIn(true)
        setUserLoading(true)
        return true
    }
    catch (error) {
        console.error("Login failed", error)
        return false
    }

}
const handleRegister = async (username, password)=>{
    try {
        const result = await registerUser(username, password)
        if(!result.ok) return false
        return true
    }
    catch (error){
        console.error("User register failed", error)
        return false
    }
}
const handleDeleteTask = async (id)=>{
    const success = await deleteTask(id)
    if(!success) return
    setTasks(prev => prev.filter(task => task.taskId !==id))
}
const  handleSubmit = async (task)=>{
try {
    const result = await createTask(task)
    if(result.status === 401){
        handleLogout()
        return false
    }
    if (!result.ok) return false
    setTasks(prev=>[...prev, result.data])
    return true
}
catch (error){
    console.error("TaskItem creating is failed", error)
    return false
}

}
const handelShowAddTask = ()=>{
    setShowAddTask(true)
}
const closeAddTask = ()=>{
    setShowAddTask(false)
}
const showRegisterForm= ()=>{
    setIsRegistered(false)
    }
    const closeRegisterFOrm =()=>{
    setIsRegistered(true)
    }
  return (
      <Routes>
          <Route path="/" element={
                              <>
                                  <Header appName={appName} />
                                  {loggedIn && currentUser ? (<Welcome username = {currentUser.username} role={currentUser.role} onUpdateUsername={updateUsername} onLogout={handleLogout} onPasswordChange={updatePassword}/>): "Sign in."}
                                  {loggedIn && currentUser?.role==="ADMIN" && <Link to="/admin">Open Admin Panel</Link>
                                  }
                                  {!loggedIn && isRegistered && <><LoginForm onLogin={handleLogin}  /><br/>
                                      <button type="button" onClick={showRegisterForm}>Register</button>
                                  </> }
                                  {!loggedIn && !isRegistered && <RegisterForm onClose={closeRegisterFOrm} onRegister={handleRegister} />}
                                  {loggedIn && <Logout onLogout={handleLogout}/>}
                                  <p>{loggedIn ? "Logged in" : "Not Logged in"}</p>
                                  {tasks.length!==0 && loggedIn ?(
                                      <ul>
                                          { tasks.map(task =>
                                              <TaskItem
                                                  key={task.taskId}
                                                  task={task}
                                                  onDelete={handleDeleteTask}   onUpdate={updateTask}/>
                                          )}
                                      </ul>) :(
                                      <p>{loggedIn && "We have no Tasks"}</p>
                                  )}
                                  {loggedIn && (<div><button onClick={handelShowAddTask}>New Task</button></div>)}

                                  {loggedIn && showAddTask && (<AddTaskForm onSubmit={handleSubmit} onClose={closeAddTask}  />)}

                              </>

          }/>
          <Route path="/admin" element={userLoading ? <p>User Loading</p>: loggedIn && currentUser?.role==="ADMIN" ? <AdminPanel currentUserId={currentUser.id} onLogout={handleLogout} currentUserRole={currentUser.role} /> : <Navigate to="/" replace />}/>
      </Routes>

  )
}
export default App
