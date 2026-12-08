import {useState} from "react";
import UpdatePasswordForm from "./UpdatePasswordForm.jsx";
import UpdateUsernameForm from "./UpdateUsernameForm.jsx";

function Welcome({username, role, onUpdateUsername, onLogout, onPasswordChange}) {
    const [showUpdateUsername, setShowUpdateUsername] = useState(false)
    const [showUpdatePassword, setShowUpdatePassword] = useState(false)
    const handleShowUpdateUsername = ()=>{
        setShowUpdateUsername(true)
        closeUpdatePassword()
    }
    const closeUpdateUsername = ()=>{
        setShowUpdateUsername(false)
    }
    const handleShowUpdatePassword =()=>{
        setShowUpdatePassword(true)
        closeUpdateUsername()
    }
    const closeUpdatePassword = ()=>{
        setShowUpdatePassword(false)
    }
    return(
        <>
            <h3>Welcome {username !== null ? username: ""}</h3>
            {username && (<><button onClick={handleShowUpdateUsername}>Edit username</button><br/>
                <button onClick={handleShowUpdatePassword}>Change password</button></>)}


            {showUpdateUsername &&

                <UpdateUsernameForm currentUsername={username} onUpdate={onUpdateUsername} onClose={closeUpdateUsername} onLogout={onLogout} />
            }
            {showUpdatePassword &&
                <UpdatePasswordForm onClose={closeUpdatePassword} onSubmit={onPasswordChange}/>
            }
            {role && (
                <div>
                    <p>Role {role}</p>
                </div>) }

        </>


    )
}
export default Welcome