import {useState} from "react";

function PasswordChangeForm({userId, onPasswordChange, onClose}){
    const [newPassword, setNewPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const handleSubmit = async (event)=>{
        event.preventDefault()
        if(isSubmitting) return
        if(newPassword.trim()==="") return
        setIsSubmitting(true)
        try {
            const success = onPasswordChange(userId, newPassword)
            if (!success) {
                console.error("Change password failed")
                return
            }
            console.log("Password changed successfully")
            onClose()
        }
        finally {
            setIsSubmitting(false)
        }

    }
    return(
        <form onSubmit={handleSubmit}>
            <label>New password</label>
            <input value={newPassword} onChange={event => (setNewPassword(event.target.value))} type="password" required/>
            <button type="submit" disabled={isSubmitting}>Save</button>
            <button type="button" onClick={onClose}>Close</button>
        </form>
    )
}
export default PasswordChangeForm