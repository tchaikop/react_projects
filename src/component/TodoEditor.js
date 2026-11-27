import { useContext, useRef, useState } from 'react';
import './TodoEditor.css';
import { TodoContext } from '../App';


function TodoEditor() {

  const {onCreate} = useContext(TodoContext);

    const[content,setcontent] =useState("");
    const inputRef = useRef();

    function onChangeContent(e) {
      setcontent(e.target.value);
    }

    //추가 버튼 -> 이벤트 핸들러
    function onSubmit() {
      if(!content) { //참 ->공백을 입력됨
         inputRef.current.focus();
        return;

      }
      onCreate(content);
      setcontent("");  //입력폼 초기화
      inputRef.current.focus();
    }

    function onKeyDown(e){  //엔터티 입력 이벤트

      if(e.keyCode === 13){  //엔터키 코드번호 13
      onSubmit();
      }

    }


    return(

       <div className="TodoEditor">
        <h4>새로운 Todo 작성하기 ✏️</h4>

        <div className="editor_wrapper">
        <input 
          ref={inputRef} 
          value={content} 
          placeholder="새로운 할일..." 
          onChange={onChangeContent}
          onKeyDown={onKeyDown}
          ></input>
        <button onClick={()=>onSubmit()}>추가</button>
       
        </div>
        
        </div>
    );
}

export default TodoEditor;