import {useState} from "react";
import UserEditForm from "./UserEditForm.jsx";
import PasswordChangeForm from "./PasswordChangeForm.jsx";
import AddTaskForm from "../task/AddTaskForm.jsx";
import TaskItem from "../task/TaskItem.jsx";
function UsersList({users, onDelete, onClose, currentId, onEdit, onChangePassword, onLogout, onShowTasksByUserId, onCreateTask, onDeleteTask, currentUserRole, onEditTask}){
    const [selectedUserId, setSelectedUserId] = useState(null)
    const [selectedEditingUserId, setSelectedEditingUserId] = useState(null)
    const [selectedChangePasswordUserId, setSelectedChangePasswordUserId] = useState(null)
    const [selectedShowTasksUserId, setSelectedShowTasksUserId] = useState(null)
    const [tasks, setTasks] = useState([])
    const [selectedCreateTaskUserId, setSelectedCreateTaskUserId] = useState(null)
    const availableUsers = (users.map(user => ({id: user.id, username: user.username})))
    const closeDetails = () =>{
        closeShowTasksByUserId()
        setSelectedUserId(null)
    }
    const handleShowEdit = (id)=> setSelectedEditingUserId(id)
    const closeEdit = ()=> setSelectedEditingUserId(null)
    const handleShowChangePassword = (id)=> setSelectedChangePasswordUserId(id)
    const closeChangePassword = ()=> setSelectedChangePasswordUserId(null)
    const handleShowTasksByUserId = async (id)=>{
        closeShowTasksByUserId()
        setTasks([])
        const data = await onShowTasksByUserId(id)
        if (!Array.isArray(data)) return
        setTasks(data)
        setSelectedShowTasksUserId(id)
    }
    const closeShowTasksByUserId = ()=>{
        closeCreateTask()
        setSelectedShowTasksUserId(null)
        setTasks([])
    }
    const showCreateTask = (id)=> setSelectedCreateTaskUserId(id)
    const closeCreateTask = ()=> setSelectedCreateTaskUserId(null)
    const handleShowDetails = (id) =>{
        closeCreateTask()
        closeShowTasksByUserId()
        setSelectedUserId(id)
    }
    const handleCreateTask = async (taskData)=>{
        const result = await onCreateTask(taskData)
        if(!result.ok){
            return {
                ok: result.ok,
                error: result.error
            }
        }
        setTasks(prev => [...prev, result.data])
        return {
            ok: result.ok,
            error: null
        }
    }
    const handleDeleteTask = async (id)=>{
        const result = await onDeleteTask(id)
        if(!result.ok) return result
        setTasks(prev => prev.filter(task => task.taskId !==id))
        return result
    }
    const handleEditTask = async (taskData, id) => {
        const data = await onEditTask(taskData, id)

        if (!data || typeof data !== "object") return null

        if (selectedShowTasksUserId !== data.owner.id) {
            setTasks(prev => prev.filter(task =>
                task.taskId !== data.taskId
            ))
        } else {
            setTasks(prev => prev.map(task =>
                task.taskId === data.taskId ? data : task
            ))
        }

        return data
    }
    return(
        <>
        <ul>
            {users.map(user =>
                <li key={user.id} style={{marginBottom: "10px"}}>
                    <p>Id: {user.id}</p>
                    <h3>Username: {user.username}{currentId===user.id && "(Me)"}</h3>
                    <button onClick={()=>handleShowDetails(user.id)}>Details</button>
                    {selectedUserId===user.id && <>
                        <p>Role: {user.role}</p>
                        <p>Creating Date: {user.createdAt}</p><br/>
                        <button onClick={() =>handleShowTasksByUserId(user.id)}>Show tasks</button>
                        {selectedShowTasksUserId===user.id && (
                            <>
                                {tasks.length !== 0 ? (<ul>{tasks.map(task => (<TaskItem key={task.taskId} task={task} onDelete={handleDeleteTask} currentUserRole={currentUserRole} onUpdate={handleEditTask} availableUsers={currentUserRole==="ADMIN" ? availableUsers: null} />))}</ul>) : (<p>This user has no tasks.</p>)}
                                <button onClick={() => showCreateTask(user.id)}>Create Task</button>
                                {selectedCreateTaskUserId===user.id && <AddTaskForm onSubmit={handleCreateTask} userId={currentUserRole==="ADMIN" ? user.id: null} onClose={closeCreateTask} />}
                                <button onClick={closeShowTasksByUserId}>Close tasks</button>
                            </>
                        )}
                        <button onClick={closeDetails}>Close details</button><br/></> }

                    <button onClick={()=>handleShowEdit(user.id)}>Edit user</button>
                    {selectedEditingUserId===user.id && <UserEditForm onEdit={onEdit} userId={user.id} onClose={closeEdit} userUsername={user.username} userRole={user.role} currentUserId={currentId} onLogout={onLogout} />}
                    <button onClick={() =>handleShowChangePassword(user.id)}>Change password</button>
                    {selectedChangePasswordUserId===user.id && <PasswordChangeForm userId={user.id} onPasswordChange={onChangePassword} onClose={closeChangePassword}/>}
                    <button onClick={()=>onDelete(user.id)} disabled={currentId===user.id} type="button">Delete</button>
                </li>)}

        </ul>
            <button onClick={onClose}>Close Users list</button>
        </>
    )
}
export default UsersList