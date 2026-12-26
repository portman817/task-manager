import EditingTaskForm from "./EditingTaskForm.jsx";
import {useState} from "react";

function TaskItem({task, onDelete, onUpdate, currentUserRole, availableUsers}){
    const [editingTaskId, setEditingTaskId] = useState(null)
    const showEditingTask = (id) => setEditingTaskId(id)
    const closeEditingTask = () => setEditingTaskId(null)
    const [error, setError] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)
    const handleDelete = async () =>{
        if(isDeleting) return
        setError("")
        setIsDeleting(true)
        try {
            const result = await onDelete(task.taskId)
            if(!result.ok) {
                const message = result.error?.message ?? "Deleting task failed"
                setError(message)
                console.log(message)
                return
            }

        }
        finally {
            setIsDeleting(false)
        }
    }
    return(
        <li ><button onClick={()=> showEditingTask(task.taskId)}>Edit</button>{task.title}
            <button onClick={handleDelete} disabled={isDeleting}>Delete</button><br/>
            {currentUserRole==="Admin" && <p>{task.taskId}</p>}
            <p>{task.description}</p>
            <p>{task.status}</p>
            {editingTaskId && <EditingTaskForm task={task} onClose={closeEditingTask} onUpdate={onUpdate} availableUsers={availableUsers} currentUserRole={currentUserRole} />}
        </li>)
}

export default TaskItem;