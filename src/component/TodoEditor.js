import { useState } from 'react';
import './TodoEditor.css';

function TodoEditor({onCreate}) {

    const[content,setcontent] =useState("");

    function onChangeContent(e) {
      setcontent(e.target.value);
    }


    return(

       <div className="TodoEditor">
        <h4>새로운 Todo 작성하기 ✏️</h4>

        <div className="editor_wrapper">
        <input value={content} placeholder="새로운 할일..." onChange={onChangeContent}></input>
        <button onClick={()=>onCreate(content)}>추가</button>
       
        </div>
        
        </div>
    );
}

export default TodoEditor;