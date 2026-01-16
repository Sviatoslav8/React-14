import { Link } from "react-router-dom"
import "../styles/Profile.css"

const Profile = ({currentUser,onSetCurrentUser}) => {
  
  return (
    <div className="container-profile">
      <div className="flex-profile">
        <div className="item-title"><h2>Профіль</h2></div>
        <Link to="/" className="link-logout"><button className="btn-logout" onClick={()=>onSetCurrentUser(null)}>Вийти</button></Link>
        <div className="item"><p>{currentUser?.name}</p></div>
        <div className="item"><p>{currentUser?.lastName}</p></div>
        <div className="item"><p>{currentUser?.patronymic}</p></div>
        <div className="item"><p>{currentUser?.email}</p></div>
        <div className="item-btn-profile">
          <button className="update-profile-btn">Редагувати</button>
          <Link to="/" className="back-btn-profile">Назад</Link>
        </div>
      </div>
    </div>
  )
}

export default Profile
