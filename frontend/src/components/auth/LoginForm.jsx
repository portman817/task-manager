import {useState} from "react";
import {logIn} from "../../api/authApi.js"

function LoginForm({onLogin}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false)
    const handleSubmit = async (event) => {
        event.preventDefault()
        if(isSubmitting) return
        setIsSubmitting(true)
        try {
            const result = await logIn(username, password)
            if(!result.ok) return
            localStorage.setItem("token", result.data.token)
            onLogin()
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