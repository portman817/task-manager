const logIn = async (username, password)=>{
    const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username,
            password})
    })
    if (!response.ok) {
        try {
            const error = await response.json()
            console.log("Login failed");
            return {
                ok: response.ok,
                status: response.status,
                data: null,
                error: error

        }
        }
        catch{
            return {
                ok: response.ok,
                status: response.status,
                data: null,
                error: {
                    status: response.status,
                    error: "HTTP_ERROR",
                    message: "Login failed",
                    details: null
                }
            }
        }
    }
    const data = await response.json()
    return {
        ok: response.ok,
        status: response.status,
        data: data,
        error: null
    }
}
const registerUser = async (username, password)=>{
    const response = await fetch("http://localhost:8080/auth/register",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    })
    if(!response.ok){
        try {
            const data = await response.json()
            console.log("Register failed");
            return {
                ok: response.ok,
                status: response.status,
                data: null,
                error: data

            }
        }
        catch {
            return {
                ok: response.ok,
                status: response.status,
                data: null,
                error: {
                    status: response.status,
                    error: "HTTP_ERROR",
                    message: "Register failed",
                    details: null
                }
            }
        }
    }
     return {
        ok: response.ok,
        status: response.status,
        data: null,
         error: null
    }
}
export {logIn, registerUser}