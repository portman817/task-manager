import {useState} from "react";
import TASK_STATUSES from "../../constants/taskStatuses.js"

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} username
 * @property {string} role
 * @property {string} createdAt
 */
/**
 * @typedef {Object} Task
 * @property {number} taskId
 * @property {string} title
 * @property {string} description
 * @property {string} status
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {User} owner
 */
/**
 * @param {Object} props
 * @param {Task} props.task
 */

function EditingTaskForm({task, onClose, onUpdate, availableUsers, currentUserRole}){
    const [editTitle, setEditTitle] = useState(task.title)
    const [editDescription, setEditDescription] = useState(task.description)
    const [editTaskStatus, setEditTaskStatus] = useState(task.status)
    const [userId, setUserId] = useState(task.owner.id)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const handleSubmit = async (event)=>{
        event.preventDefault()
        if(isSubmitting) return
        const updatedTaskFields = {}
        if(editTitle !== task.title) updatedTaskFields.title=editTitle
        if(editDescription !== task.description) updatedTaskFields.description=editDescription
        if(editTaskStatus !== task.status) updatedTaskFields.taskStatus=editTaskStatus
        if(currentUserRole ==="ADMIN" && availableUsers) updatedTaskFields.userId=userId
        if(Object.keys(updatedTaskFields).length===0) return
        setIsSubmitting(true)
        try {
            const success = await onUpdate(updatedTaskFields, task.taskId)
            if(!success) return
            onClose()
        }
        finally {
            setIsSubmitting(false)
        }

    }
    return(<form onSubmit={handleSubmit} style={{border: "1px white solid"}}>
        <label>Title</label><br/>
        <input required value={editTitle} onChange={event => {setEditTitle(event.target.value)}}/><br/>
        <label>Description</label><br/>
        <input value={editDescription} onChange={event => {setEditDescription(event.target.value)}}/><br/>
        <label>Task Status</label><br/>
        <select style={{marginBottom: "20px", padding: "5px"}} value={editTaskStatus} onChange={event => {setEditTaskStatus(event.target.value)}}>
            {Object.entries(TASK_STATUSES).map(([value, label]) =><option key={value} value={value}>{label}</option>)}
        </select><br/>
        {(currentUserRole==="ADMIN" && availableUsers) &&
            <select value={userId} onChange={event => setUserId(Number(event.target.value))}>
                {availableUsers.map(({id, username}) => <option key={id} value={id}>{username}</option>)}
            </select>}
        <button style={{marginRight: "10px"}} type="submit" disabled={isSubmitting}>Save</button>
        <button type="button" onClick={onClose}>Close Editing</button>
    </form>)
}

export default EditingTaskForm;