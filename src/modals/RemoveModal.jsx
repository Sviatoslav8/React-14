import "../styles/RemoveModal.css"
import {remove} from "../services/crud";

const RemoveModal = ({id,data,onSetData,onSetisActiveModal}) => {

  const handleRemoveCategory = ()=>{
    remove(id,data,onSetData);
    onSetisActiveModal(prev=>!prev);
  }
  return (
    <div className="contrainer-remove-modal">
        <h2 className="title-remove-modal">Дійсно видалити?</h2>
      <div className="flex-remove-modal">
        <button className="remove-btn-modal" onClick={handleRemoveCategory}>Видалити</button>
        <button className="back-btn-remove-modal" onClick={()=>onSetisActiveModal(prev=>!prev)}>Назад</button>
      </div>
    </div>
  )
}

export default RemoveModal
