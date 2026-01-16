import { Link } from "react-router-dom"
import "../styles/CategoryList.css"
import Category from "../components/Category"
import AddCategoryModal from "../modals/AddCategoryModal"
import RemoveModal from "../modals/RemoveModal"
import { useState } from "react"
import {update} from "../services/crud"

const CategoryList = ({categories,onSetIsActiveUpdate,isActiveUpdate,isActiveModal,isActiveModalRemove,onSetIsActiveModal,onSetIsActiveModalRemove,onSetCategories}) => {
  const[categoryId,setCategoryId] = useState(null);
  const[categoryUpdate,setCategoryUpdate] = useState({id:null,categoryName:""});

  const updateCategory = (e)=>{
    e.preventDefault();
    onSetIsActiveUpdate(prev=>!prev)
    update(categoryUpdate,categories,onSetCategories);
  }
  return (
    <div className={`container-list`}>
      <div className="flex-list">
        <div className="item-title-list">
          <h2 className="title-list">Категорії</h2>
        </div>
        <div className="item-categories">
          {categories.map((c)=>(
            <Category key={c.id} id={c.id} categoryId={categoryId} updatedCategory={categoryUpdate.categoryName} isActiveUpdate={isActiveUpdate} onSetCategoryUpdate={setCategoryUpdate} onSetIsActiveUpdate={onSetIsActiveUpdate} onSetCategoryId={setCategoryId} category={c.categoryName} onSetIsActiveModal={onSetIsActiveModalRemove}/>
          ))}
        </div>
        <div className="btn-list">
          {isActiveUpdate ? <button className="add-btn-list" onClick={updateCategory}>Оновити</button>:<button className="add-btn-list" onClick={()=>onSetIsActiveModal(prev=>!prev)}>Створити категорію</button>}
          {isActiveUpdate ? <button className="back-list-link" onClick={()=>onSetIsActiveUpdate(prev=>!prev)}>Скасувати</button> : <Link to="/" className="back-list-link">Назад</Link>}
        </div>
      </div>
      {isActiveModal && <AddCategoryModal categories={categories} onSetIsActiveModal={onSetIsActiveModal} onSetCategories={onSetCategories}/>}
      {isActiveModalRemove && <RemoveModal onSetisActiveModal={onSetIsActiveModalRemove} id={categoryId} data={categories} onSetData={onSetCategories}/>}
    </div>
  )
}

export default CategoryList
