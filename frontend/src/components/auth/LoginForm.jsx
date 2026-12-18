import {useState} from "react";

function LoginForm({onLogin}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState("")
    const handleSubmit = async (event) => {
        event.preventDefault()
        if(isSubmitting) return
        setError("")
        if(username==="" || password==="") return
        setIsSubmitting(true)
        try {
            const result = await onLogin(username, password)
            if(!result.ok) {
                const message = result.error?.message ?? "Login failed"
                setError(message)
                console.log(message)
                return
            }
        }
        finally {
            setIsSubmitting(false)
        }

    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Username</label>
                <input required value={username} onChange={e => setUsername(e.target.value)}/>
            </div>

            <div>
                <label>Password</label>
                <input required type="password" value={password} onChange={e => setPassword(e.target.value)}/>
            </div>

            <button type="submit" disabled={isSubmitting}>Login</button>
        </form>
    );
}

export default LoginForm;