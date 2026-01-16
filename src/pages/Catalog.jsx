import { useState } from "react"
import RemoveModal from "../modals/RemoveModal"
import "../styles/Catalog.css"
import ProductCard from "../components/ProductCard.jsx"
import {useSearch} from "../hooks/useSearch.js"

const Catalog = ({isAdmin,products,onSetFilterAndSort,onSetProductId,productId ,onSetSortingProducts,isActiveModalRemoveProduct,onSetIsActiveModalRemoveProduct,setProducts}) => {
  const resetSorting = ()=>{
    onSetSortingProducts(null)
    onSetFilterAndSort({category:"",price:"",name:"",from:null,to:null});
  }
  const [query,setQuery] = useState("");
  const [searchProducts,setSearchProducts] = useSearch(query,products);
  const queryWritting=(e)=>{
    e.preventDefault();
    setQuery(e.target.value);
  }
  return (
    <div>
        <div className="container-catalog">
          <div>
            <h2 className="title-catalog">Знайти товар</h2>
            <input type="text" value={query} onChange={queryWritting} placeholder="Я шукаю..." className="search-catalog" />
          </div>
          <button onClick={resetSorting} className="reset-btn">Скинути сортування</button>
        </div>
        <div className="container-card-list">
          {query !== "" ? searchProducts.map(p=>(
            <ProductCard key={p.id} id={p.id}  isAdmin={isAdmin} onSetProductId={onSetProductId} name={p.name} category={p.category} img={p.img} sale={p.sale} price={p.price} stock={p.stock} onSetIsActiveModalRemoveProduct={onSetIsActiveModalRemoveProduct}/>
          )):products.map(p=>(
            <ProductCard key={p.id} id={p.id} isAdmin={isAdmin} onSetProductId={onSetProductId} name={p.name} category={p.category} img={p.img} sale={p.sale} price={p.price} stock={p.stock} onSetIsActiveModalRemoveProduct={onSetIsActiveModalRemoveProduct}/>
          ))}          {isActiveModalRemoveProduct &&<div className="container-modal-remove-product"> <RemoveModal id={productId} data={products} onSetData={setProducts} onSetisActiveModal={onSetIsActiveModalRemoveProduct}/></div>}
        </div>

    </div>
  )
}

export default Catalog
