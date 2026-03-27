const API_URL = "http://localhost:3001/api/auth";

export const login = async (email, password) => {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });
    const data= await response.json();

    if(response.ok && data.token){
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
};

export const logout =()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href="/login";
};