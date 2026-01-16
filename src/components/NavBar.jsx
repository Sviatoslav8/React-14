import { Link } from "react-router-dom"
import "../styles/NavBar.css"

const NavBar = ({isAdmin}) => {
    const customer = [
        {to: "/",label:"Головна"},
        {to: "/profile",label:"Профіль"},
        {to: "/category",label:"Обрати категорію"},
        {to: "/cart",label:"Кошик"},
    ]
    const admin = [
        {to: "/",label:"Головна"},
        {to: "/category",label:"Обрати категорію"},
        {to: "/products/add",label:"Додати продукт"},
        {to: "/category/admin",label:"Категорії"},
        {to: "/profile",label:"Профіль"},
        {to: "/order",label:"Замовлення"},
    ]
    const visitor = [
        {to: "/",label:"Головна"},
        {to: "/category",label:"Обрати категорію"},
        {to: "/registration",label:"Зареєструватись"},
        {to: "/signIn",label:"Увійти"},
    ]
  return (
    <header className="header">
      <h2 className="title">Продукти харчування</h2>
      <div className="navigate">
        {isAdmin === null && visitor.map(v=>(
            <Link key={v.to} to={v.to} className="link">{v.label}</Link>
        ))}
        {isAdmin === true && admin.map(v=>(
            <Link key={v.to} to={v.to} className="link">{v.label}</Link>
        ))}
        {isAdmin === false && customer.map(v=>(
            <Link key={v.to} to={v.to} className="link">{v.label}</Link>
        ))}
        
        
        
      </div>
    </header>
  )
}

export default NavBar
