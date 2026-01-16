import "../styles/Category.css"

const Category = ({id,isActiveUpdate,updatedCategory,categoryId,onSetCategoryUpdate,category,onSetIsActiveUpdate,onSetIsActiveModal,onSetCategoryId}) => {

  const clickRemove = ()=>{
    onSetIsActiveModal(prev=>!prev)
    onSetCategoryId(id);
  }
  const clickUpdate = ()=>{
    onSetIsActiveUpdate(prev=>!prev);
    onSetCategoryId(id);
    onSetCategoryUpdate({id:id,categoryName:category});
  }
  
  return (
      <div className='container-category'>
        {isActiveUpdate && categoryId === id ? <input type="text" value={updatedCategory} onChange={(e)=>onSetCategoryUpdate({id:id,categoryName:e.target.value})} required/>:<p className="category-title">{category}</p>}
      <div className="item-img">
        <img src="https://cdn-icons-png.flaticon.com/512/4226/4226577.png" onClick={clickUpdate} className="update-category" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PED8EDuL1-CrC0hTbDEoLzeNpDCr7RzCbQ&s" onClick={clickRemove} className="remove-category" alt="" />
      </div>
      
      </div>
  )
}

export default Category
