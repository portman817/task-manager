import {useState} from "react";

function RegisterForm({onClose, onRegister}){
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState("")
    const handleSubmit = async (event)=>{
        event.preventDefault()
        if(isSubmitting) return
        setError("")
        if(username==="" || password==="") return
        setIsSubmitting(true)
        try{
            const result = await onRegister(username, password)
            if(!result.ok) {
                const message = result.error?.message ?? "Register failed"
                setError(message)
                console.log(message)
                return
            }
            alert(`Registration user with username: ${username} is successful`)
            onClose()
        }
        finally {
            setIsSubmitting(false)
        }

    }
    return(
        <form onSubmit={handleSubmit}>
            <label>Username</label>
            <input required type="text" value={username} onChange={event => (setUsername(event.target.value))}/>
            <label>Password</label>
            <input required type="password" value={password} onChange={event => (setPassword(event.target.value))}/><br/>
            <button type="submit" style={{marginRight: "15px"}} disabled={isSubmitting}>Save</button>
            <button type="button" onClick={onClose}>Close</button>
        </form>
    )
}
export default RegisterForm