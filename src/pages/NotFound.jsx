import "../styles/NotFound.css"
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='container-notFound'>
      <div className='flex-notFound'>
        <h2 className='title-notFound'>Помилка...</h2>
        <div>
            <Link to="/" className='back-notFound'>Назад</Link>
        </div>
        
      </div>
    </div>
  )
}

export default NotFound
