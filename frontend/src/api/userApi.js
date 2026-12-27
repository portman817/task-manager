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
 * @typedef {Object} TaskResponse
 * @property {boolean} ok
 * @property {number} status
 * @property {Task|null} data
 */
/**
 * @typedef {Object} UpdatedTaskFields
 * @property {string} [title]
 * @property {string} [description]
 * @property {string} [taskStatus]
 */

const getCurrentUser = async ()=>{
    const token = localStorage.getItem("token")
    const response = await fetch("http://localhost:8080/users/me", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`}
        })
    if(!response.ok) {
        console.log(`ERROR_STATUS: ${response.status}`)
        return {
            ok: response.ok,
            status: response.status,
            data: null
        }

    }
    const data = await response.json()
    return {
        ok: response.ok,
        status: response.status,
        data: data
    }

}
const currentUserUpdateUsername = async (username)=>{
    const token = localStorage.getItem("token")
    const response = await fetch("http://localhost:8080/users/me", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({username})
    })
    if(!response.ok){
        return{
            ok: response.ok,
            status: response.status,
            data: null
        }
    }
    const data = await response.json()
    return {
        ok: response.ok,
        status: response.status,
        data: data
    }
}
const currentUserChangePassword = async (oldPassword, newPassword)=>{
    const token = localStorage.getItem("token")
    const response = await fetch("http://localhost:8080/users/me/password",{
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({oldPassword, newPassword})
    })
    if(!response.ok) {
        console.log("Password change failed")
        return {
            ok: response.ok,
            status: response.status,
            data: null
        }
    }
    return {
        ok: response.ok,
        status: response.status,
        data: null
    }
    }
const deleteTask = async (id)=>{
    const token = localStorage.getItem("token")
    const response = await fetch(`http://localhost:8080/users/me/tasks/${id}`,{
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`}
    })
    if(!response.ok){
        try {
            const error = await response.json()
            return{
                ok: response.ok,
                status: response.status,
                data: null,
                error: error}
        }
        catch {
            return {
                ok: response.ok,
                status: response.status,
                data: null,
                error: {
                    status: response.status,
                    error: "HTTP_ERROR",
                    message: "Deleting task failed",
                    details: null
                }
            }
        }

    }
    return{
        ok: response.ok,
        status: response.status,
        data: null,
        error: null}
}
const getTasks = async ()=>{
    const token = localStorage.getItem("token")
    const response = await fetch("http://localhost:8080/users/me/tasks",{
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }

    })
    if(!response.ok){
        try {
            const error = await response.json()
            return {
                ok: response.ok,
                status: response.status,
                data: null,
                error: error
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
                    message: "Load tasks failed",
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
const createTask = async (taskData)=>{
    const token = localStorage.getItem("token")
    const response = await fetch("http://localhost:8080/users/me/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(taskData)
    })
    if(!response.ok){
        try {
            const error = await response.json()
            return{
                ok: response.ok,
                status: response.status,
                data: null,
                error: error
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
                    message: "Creating task failed",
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
/**
 * @param {UpdatedTaskFields} updatedTaskFields
 * @param {number} taskId
 * @returns {Promise<TaskResponse>}
 */
const editTask = async (updatedTaskFields, taskId)=>{
    const token = localStorage.getItem("token")
    const response = await fetch(`http://localhost:8080/users/me/tasks/${taskId}`,{
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedTaskFields)
    })
    if(!response.ok) return {
        ok: response.ok,
        status: response.status,
        data: null
    }
    const data = await response.json()
    return {
        ok: response.ok,
        status: response.status,
        data: data
    }

}

export {getCurrentUser, currentUserUpdateUsername, currentUserChangePassword, deleteTask, getTasks, createTask, editTask}