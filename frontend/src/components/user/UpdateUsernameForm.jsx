import {useState} from "react"

/**
 *
 * @param props
 * @param {string} props.currentUsername

 */
function UpdateUsernameForm({currentUsername, onUpdate, onClose, onLogout}) {
    const [newUsername, setNewUserName] = useState(currentUsername)
    const [error, setError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const handleSubmit = async (event) => {
        event.preventDefault()
        if(isSubmitting) return
        if (currentUsername === newUsername){
            setError("The new username must be different from the current username.")
            return
        }
        setIsSubmitting(true)
        try {
            const success = await onUpdate(newUsername)
            if(!success) {
                setError("Failed to update username. Please try again.")
                return
            }
            alert("Your username has been successfully updated. Please log in again using your new username.")
            onLogout()
        }
        finally {
            setIsSubmitting(false)
        }

    }
    return(
        <form onSubmit={handleSubmit}>
            <label>New username</label>
            <input required value={newUsername} onChange={event=>{setNewUserName(event.target.value)}}/><br/>
            {error && <span>{error}</span>}
            <button type="submit" disabled={isSubmitting}>Save</button><br/>
            <button type="button" onClick={onClose}>Close</button>
        </form>)
}
export default UpdateUsernameForm