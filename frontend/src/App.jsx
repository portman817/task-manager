import './App.css'
import {useEffect, useState} from 'react'
import LoginForm from "./components/auth/LoginForm.jsx";
import TaskItem from "./components/task/TaskItem.jsx";
import AddTaskForm from "./components/task/AddTaskForm.jsx";
import RegisterForm from "./components/auth/RegisterForm.jsx";
import Welcome from "./components/user/Welcome.jsx";
import {currentUserChangePassword, currentUserUpdateUsername, getCurrentUser, deleteTask, getTasks, editTask, createTask} from "./api/userApi.js";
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
    const [showRegisterForm, setShowRegisterForm] = useState(false)
    const [userLoading, setUserLoading] = useState(loggedIn)
    const [tasksError, setTasksError] = useState("")

    const handleLogout = ()=>{
        setLoggedIn(false)
        localStorage.removeItem("token")
        setTasks([])
        setCurrentUser(null)
        setUserLoading(false)
        setShowAddTask(false)
    }
    useEffect(() => {
        let ignore = false
        if(!loggedIn){
            return
        }
        const loadCurrentUser = async ()=>{
            try {
                const result = await getCurrentUser()
                if(ignore) return
                if(result.status===401){
                    handleLogout()
                    return
                }
                if(!result.ok) return
                setCurrentUser(result.data)

            }
            catch (error){
                if(!ignore) console.log("Failed to load current user:", error)

            }
            finally {
                if(!ignore) setUserLoading(false)

            }

        }
        void loadCurrentUser()
        return ()=>{
            ignore=true
        }

    }, [loggedIn])
    useEffect(() => {
        let ignore = false
        if (!loggedIn || location.pathname !== "/") return
        const loadTasks = async () => {
            try {
                setTasksError("")
                const result = await getTasks()
                if(ignore) return
                if (result.status === 401) {
                    handleLogout()
                    return
                }
                if (!result.ok){
                    const message = result.error?.message ?? "Failed to load task"
                    setTasksError(message)
                    console.log(message)
                    return
                }
                setTasks(result.data)

            } catch (error)  {
                if(!ignore){
                    setTasksError("Failed to load task")
                    console.log("Failed to load task: ", error)
                }
            }
        }
        void loadTasks()
        return ()=>{
            ignore=true
        }

    }, [loggedIn, location.pathname])
const appName = "Task Manager";
const handleUpdateTask = async (updatedTask, id)=>{
    try{
        const result = await editTask(updatedTask, id)
        if(result.status===401){
            handleLogout()
            return false
        }
        if(!result.ok) return false
        setTasks(prev =>prev.map(task => task.taskId === result.data.taskId ? result.data: task))
        return true
    }
    catch (error) {
        console.error("Update task failed", error)
        return false
    }

}
const handleUpdatePassword = async (oldPassword, newPassword) =>{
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
        console.error("Password change failed", error)
        return false
    }

}
const handleUpdateUsername = async (username)=>{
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
        if(!result.ok) {
            return {
                ok: result.ok,
                error: result.error
            }
        }
        localStorage.setItem("token", result.data.token)
        setLoggedIn(true)
        setUserLoading(true)
        return {
            ok: result.ok,
            error: null
        }
    }
    catch (error) {
        console.error("Login failed", error)
        return {
            ok: false,
            error: {
                status: null,
                error: "UNEXPECTED_ERROR",
                message: "Login failed",
                details: null
            }
        }
    }

}
const handleRegister = async (username, password)=>{
    try {
        const result = await registerUser(username, password)
        if(!result.ok){
            return {
                ok: result.ok,
                error: result.error
            }
        }
        return {
            ok: result.ok,
            error: null
        }
    }
    catch (error){
        console.error("User register failed", error)
        return  {
            ok: false,
            error: {
                status: null,
                error: "UNEXPECTED_ERROR",
                message: "Register failed",
                details: null
            }
        }
    }
}
const handleDeleteTask = async (id)=>{
    try {
        const result = await deleteTask(id)
        if(result.status===401){
            handleLogout()
            return {
                ok: result.ok,
                error: result.error
            }
        }
        if(!result.ok){
            return {
                ok: result.ok,
                error: result.error
            }
        }
        setTasks(prev => prev.filter(task => task.taskId !==id))
        return {
            ok: result.ok,
            error: null
        }
    }
    catch (error) {
        console.error("Deleting task failed", error)
        return {
            ok: false,
            error: {
                status: null,
                error: "UNEXPECTED_ERROR",
                message: "Deleting task failed",
                details: null
            }
        }
    }

}
const  handleCreateTask = async (task)=>{
try {
    const result = await createTask(task)
    if(result.status === 401){
        handleLogout()
        return {
            ok: result.ok,
            error: result.error
        }
    }
    if (!result.ok){
        return {
            ok: result.ok,
            error: result.error
        }
    }
    setTasks(prev=>[...prev, result.data])
    return {
        ok: result.ok,
        error: null
    }
}
catch (error){
    console.error("Creating task failed", error)
    return {
        ok: false,
        error: {
            status: null,
            error: "UNEXPECTED_ERROR",
            message: "Creating task failed",
            details: null
        }
    }
}

}
const handleShowAddTask = ()=>{
    setShowAddTask(true)
}
const handleCloseAddTask = ()=>{
    setShowAddTask(false)
}
const handleShowRegisterForm= ()=>{
    setShowRegisterForm(true)
    }
    const handleCloseRegisterForm =()=>{
    setShowRegisterForm(false)
    }
  return (
      <Routes>
          <Route path="/" element={
                              <>
                                  <Header appName={appName} />
                                  {loggedIn && currentUser ? (<Welcome username = {currentUser.username} role={currentUser.role} onUpdateUsername={handleUpdateUsername} onLogout={handleLogout} onPasswordChange={handleUpdatePassword}/>): "Sign in."}
                                  {loggedIn && currentUser?.role==="ADMIN" && <Link to="/admin">Open Admin Panel</Link>
                                  }
                                  {!loggedIn && !showRegisterForm && <><LoginForm onLogin={handleLogin}  /><br/>
                                      <button type="button" onClick={handleShowRegisterForm}>Register</button>
                                  </> }
                                  {!loggedIn && showRegisterForm && <RegisterForm onClose={handleCloseRegisterForm} onRegister={handleRegister} />}
                                  {loggedIn && <Logout onLogout={handleLogout}/>}
                                  <p>{loggedIn ? "Logged in" : "Not Logged in"}</p>
                                  {tasks.length!==0 && loggedIn ?(
                                      <ul>
                                          { tasks.map(task => <TaskItem key={task.taskId} task={task} onDelete={handleDeleteTask} onUpdate={handleUpdateTask}/>)}
                                      </ul>) :(<p>{loggedIn && "We have no Tasks"}</p>)}
                                  {loggedIn && (<div><button onClick={handleShowAddTask}>New Task</button></div>)}

                                  {loggedIn && showAddTask && (<AddTaskForm onSubmit={handleCreateTask} onClose={handleCloseAddTask}  />)}

                              </>

          }/>
          <Route path="/admin" element={userLoading ? <p>User Loading</p>: loggedIn && currentUser?.role==="ADMIN" ? <AdminPanel currentUserId={currentUser.id} onLogout={handleLogout} currentUserRole={currentUser.role} /> : <Navigate to="/" replace />}/>
      </Routes>

  )
}
export default App
