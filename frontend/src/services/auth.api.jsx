import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "" : "http://localhost:3000");

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

export async function register({username,email,password}){
    try{
    const response=await api.post("/api/auth/register",{
        username,
        email,
        password
    })
    return response.data
}catch(error){
    throw error.response?.data||error
}
}

export async function login({email,password}){
    try{
        const response =await api.post("/api/auth/login",{
            email,
            password
        })
        return response.data

    }catch(error){
         throw error.response?.data||error

    }
}

export async  function getdetails(){

    try{const response=await api.get("/api/auth/get-me")

        return response.data
    }catch(error){
        throw error.response?.data||error
    }
    

}

export async function logout(){
    try{
        const response=await api.post("/api/auth/logout")
        return response.data
    }catch(error){
        throw error.response?.data||error
    }
}

export async function generateInterviewReport({resume,selfDescription,jobDescription,targetRole}){
    try{
        const formData = new FormData()
        if (resume) formData.append("resume", resume)
        if (selfDescription) formData.append("selfDescription", selfDescription)
        if (jobDescription) formData.append("jobDescription", jobDescription)
        if (targetRole) formData.append("targetRole", targetRole)

        const response=await api.post("/api/interview/report", formData)
        return response.data
    }catch(error){
        throw error.response?.data||error
    }
}
