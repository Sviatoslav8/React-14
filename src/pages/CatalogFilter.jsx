import { Link } from "react-router-dom"
import { filtrationSort } from "../services/filtration"
import "../styles/CatalogFilter.css"

const CatalogFilter = ({filterAndSort,categories,onSetSortingProducts,onSetFilterAndSort,products}) => {
  const handleFilter=()=>{
    onSetSortingProducts(filtrationSort(filterAndSort,products));
  }
  return (
    <div className="container-catalog-filter">
      <div className="choice-container">
        <div className="item-catalog">
          <h3 className="choice-text">Оберіть категорію:</h3>
          <select value={filterAndSort.category} onChange={(e)=>onSetFilterAndSort({...filterAndSort,category:e.target.value})}>
            <option value="">Всі категорії</option>
            {categories?.map(c=>(
              <option key={c.id} value={c.categoryName}>{c.categoryName}</option>
            ))}
          </select>
        </div>
        <div className="item-catalog-price">
          <p className="choice-text-from">Ціна від</p>
          <input type="number" value={filterAndSort.from} onChange={(e)=>onSetFilterAndSort({...filterAndSort,from:e.target.value})}/>
          <p className="choice-text-price">До</p>
          <input type="number" value={filterAndSort.to} onChange={(e)=>onSetFilterAndSort({...filterAndSort,to:e.target.value})} />
        </div>
        <div className="item-sort">
          <select value={filterAndSort.price} onChange={(e)=>onSetFilterAndSort({...filterAndSort,price:e.target.value})}>
            <option value="">Сортувати за ціною</option>
            <option value="growth">Ціна за спаданням</option>
            <option value="descend">Ціна за зростанням</option>
          </select>
          <select value={filterAndSort.name} onChange={(e)=>onSetFilterAndSort({...filterAndSort,name:e.target.value})}>
            <option value="">Сортувати за назвою</option>
            <option value="А-Я">А-Я</option>
            <option value="Я-А">Я-А</option>
          </select>
        </div>
        <div className="btn-catalog">
          <Link to="/"><button className="btn-choice-catalog" onClick={handleFilter}>Дивитись продукти</button></Link>
          <Link to="/" className="back-catalog">Назад</Link>
        </div>
      </div>
    </div>
  )
}

export default CatalogFilter
