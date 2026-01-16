import { Link,useNavigate} from "react-router-dom"
import { validate } from "../utils/validation"
import { useState } from "react"
import "../styles/SignIn.css"

const SignIn = ({users,onSetCurrentUser}) => {

  const [email, setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e)=>{
    e.preventDefault();
    const result = validate(email,password,users,onSetCurrentUser);
    if(result){ 
        setError(result);
    }else{
        setError("");
        navigate("/");
    }
  }

  
  return (
    <div className="container-register">
        <div className="flex-signIn">
            <div className="container-title">
                <h2 className="title-register">Вхід</h2>
            </div>
            <form className="form-signIn" onSubmit={handleSubmit}>
                <label className="text-register">Введіть Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-register" placeholder="Введіть email" required/>
                <label className="text-register">Введіть пароль</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-register" placeholder="Введіть пароль" required/>
                {error && <span className="error-message">{error}</span>}
                <div className="container-btn-signIn">
                    <button type="submit" className="register-btn" >Увійти</button>
                    <Link className="back-register" to="/">Назад</Link>
                </div>
            </form>
        </div>
      
    </div>
  )
}

export default SignIn