import { Navigate } from "react-router-dom"

const ProtectedRoutes = ({children,isAdmin}) => {
    if(isAdmin === false || isAdmin === null) return <Navigate to="/signIn" replace/>
  return (
    <div>
      {children}
    </div>
  )
}

export default ProtectedRoutes
