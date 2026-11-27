import { useContext } from 'react';
import './TodoItem.css'
import { TodoContext } from '../App';


function TodoItem({id, content,isDone, createdDate}) {  //부모 TodoList 전해준 props이므로 그대로

    
        const {onUpdate,onDelete} = useContext(TodoContext); // context에서 받아오기
    

    const onChangeCheckBox = ()=>{
        onUpdate(id);
    }
return(


    <div className="TodoItem">
        <div className="checkbox_col">
            <input onChange={onChangeCheckBox} checked={isDone} type="checkbox"/>

        </div>

      
    
            <div className="title_col">{content}</div>
            <div  className="date_col">{new Date(createdDate).toLocaleDateString()}</div>
           
       <div className="btn_col">
            <button onClick={()=>onDelete(id)}>삭제</button>
        </div>

</div>
);

}

export default TodoItem;