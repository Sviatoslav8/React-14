import { Link,useNavigate } from "react-router-dom"
import "../styles/Registration.css"
import { validateRegister } from "../utils/validation"
import { useState } from "react"

const Registration = ({users,onSetCurrentUser,onSetUsers}) => {
    const [name,setName] = useState("")
    const [lastName,setLastName] = useState("")
    const [patronymic,setPatronymic] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [error,setError] = useState("")
    const navigate = useNavigate();
    const handleSubmit=(e)=>{
        e.preventDefault();
        const result = validateRegister(email,password,name,lastName,patronymic,users,onSetUsers,onSetCurrentUser);
        if(result){ 
            setError(result);
        }else{
            setError("");
            navigate("/")
        }
    }
  return (
    <div className="container-register">
        <div className="flex-register">
            <div className="container-title">
                <h2 className="title-register">Реєстрація</h2>
            </div>
            <form className="form-register" onSubmit={handleSubmit}>
                <label className="text-register">Ім'я</label>
                <input type="text" className="input-register" value={name} onChange={(e)=>setName(e.target.value)}  placeholder="Введіть ім'я" required/>
                <label className="text-register">Прізвище</label>
                <input type="text" className="input-register" value={lastName} onChange={(e)=>setLastName(e.target.value)} placeholder="Введіть прізвище" required/>
                <label className="text-register">По батькові</label>
                <input type="text" className="input-register" value={patronymic} onChange={(e)=>setPatronymic(e.target.value)} placeholder="Введіть по батькові" required/>
                <label className="text-register">Email</label>
                <input type="email" className="input-register" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Введіть email" required/>
                <label className="text-register">Пароль</label>
                <input type="password" className="input-register" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Введіть пароль" required/>
                <span className="error-message">{error}</span>
                <div className="container-btn">
                    <button type="submit" className="register-btn">Зареєструватись</button>
                    <Link className="back-register" to="/">Назад</Link>
                </div>
            </form>
        </div>
      
    </div>
  )
}

export default Registration
