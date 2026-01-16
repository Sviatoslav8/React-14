import "../styles/AddCategoryModal.css"
import {add} from "../services/crud";
import { useState } from "react";

const AddCategoryModal = ({onSetIsActiveModal,categories,onSetCategories}) => {

  const [category,setCategory] = useState({
    id:null,
    categoryName:""
  });

  const createCategory = (e)=>{
    e.preventDefault();
    add(category,categories,onSetCategories)
    onSetIsActiveModal(prev=>!prev)
    setCategory({id:null,categoryName:""});
  }
  return (
    <div className="container-modal-category">
      <input type="text" className="input-modal-category" onChange={(e) =>setCategory(prev => ({...prev, categoryName: e.target.value}))} placeholder="Напишіть назву категорії" required/>
      <div className="btn-list">
          <button className="add-btn-category" onClick={createCategory}>Додати категорію</button>
          <button className="back-list-link" onClick={()=>onSetIsActiveModal(prev=>!prev)}>Назад</button>
        </div>
    </div>
  )
}

export default AddCategoryModal