import {useState} from "react";

function UpdatePasswordForm({onClose, onSubmit}) {
    const [oldPassword, setOldPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const handleSubmit = async (event)=>{
        event.preventDefault()
        if(isSubmitting) return
        if(oldPassword === newPassword) {
            alert("The old and new passwords must be different.")
            return
        }
        setIsSubmitting(true)
        try {
            const success = await onSubmit(oldPassword, newPassword)
            if(!success) {
                alert("Password change failed")
                return
            }
            alert("PASSWORD CHANGED")
            onClose() 
        }
        finally {
            setIsSubmitting(false)
        }
        
    }
    return(
        <form onSubmit={handleSubmit}>
            <label>Old password</label>
            <input required type="password" value={oldPassword} onChange={event => (setOldPassword(event.target.value))}/>
            <label>New password</label>
            <input required type="password" value={newPassword} onChange={event => (setNewPassword(event.target.value))}/>
            <button type="submit" disabled={isSubmitting}>Save</button>
            <button type="button" onClick={onClose}>Close</button>
        </form>
    )
}
export default UpdatePasswordForm