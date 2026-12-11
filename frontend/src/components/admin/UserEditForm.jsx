import {useState} from "react"
import USER_ROLES from "../../constants/userRoles.js"
function UserEditForm({userId, onEdit, onClose, userUsername, userRole, currentUserId, onLogout}){
    const [username, setUsername] = useState(userUsername)
    const [role, setRole] = useState(userRole)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState("")
    const handleSubmit = async (event)=>{
        event.preventDefault()
        if(isSubmitting) return
        setError("")
        if(role==="" || role===null) return
        if(username===userUsername && role===userRole){
            setError("The username or role must be different from its current value.")
            return
        }
        setIsSubmitting(true)
        try {
            const userData = {username, role}
            const success = await onEdit(userId, userData)
            if(!success) return
            if (userId===currentUserId) onLogout()
            onClose()
        }
       finally {
            setIsSubmitting(false)
        }

    }
    return(
        <form onSubmit={handleSubmit}>
            <h3>Edit User</h3>
            <label>Username</label>
            <input value={username} onChange={event => (setUsername(event.target.value))}/>
            <label>Role</label>
            <select value={role} disabled={currentUserId===userId} onChange={event => (setRole(event.target.value))}>
                {Object.entries(USER_ROLES).map(([value, label])=><option key={value} value={value}>{label}</option>)}
            </select>
            {error && <span>{error}</span>}
            <button type="subtmit" disabled={isSubmitting}>Save</button>
            <button type="button" onClick={onClose}>Close</button>
        </form>
    )
}
export default UserEditForm