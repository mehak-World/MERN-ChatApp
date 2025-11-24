

// Function to logout the user
export const logout = (navigate, setUser) => {
    console.log("Logout called")

    // Remove the token from the local storage
    localStorage.removeItem("token")
    localStorage.removeItem("email")
    localStorage.removeItem("name")
    localStorage.removeItem("userId")

    // Remove the user from the context
    setUser(null)

    navigate("/login")
}