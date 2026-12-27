import TASK_STATUSES from "../../constants/taskStatuses.js"
import {useState} from "react";

function AddTaskForm({onSubmit, onClose, userId}){
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [taskStatus, setTaskStatus] = useState("WARTET")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState("")
    const handleCreateTask = async (event)=>{
        event.preventDefault()
        if(isSubmitting) return
        if(title.trim()==="") return
        const taskData = {title, description, taskStatus}
        if(userId!==null) {
            taskData.userId = userId
        }
        setIsSubmitting(true)
        setError("")
        try{
            const result = await onSubmit(taskData)
            if(!result.ok) {
                const message = result.error?.message ?? "Creating task failed"
                setError(message)
                console.log(message)
                return
            }
            onClose()
        }
        finally {
            setIsSubmitting(false)
        }

    }
    return(<form onSubmit={handleCreateTask}>
        <p>New Task: {title}</p>
        <label>Title</label>
        <input required value={title} onChange={event => { setTitle(event.target.value)}}/>
        <label>Description</label>
        <input value={description} onChange={event => {setDescription(event.target.value)}}/>
        <label>Task Status</label>
        <select value={taskStatus} onChange={event => {setTaskStatus(event.target.value)}}>
            {Object.entries(TASK_STATUSES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button type="submit" disabled={isSubmitting}>Add Task</button>
        <div><button type="button" onClick={onClose}>Close add Tasks</button></div>
    </form>)
}

export default AddTaskForm;