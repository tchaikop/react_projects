
import { useRef, useState } from 'react';
import './App.css';
import Header from './component/Header';
import TodoEditor from './component/TodoEditor';
import TodoList from './component/TodoList';


const mockTodo = [ 
  {
    id: 0,
    isDone: false,
    content: "React 공부하기",
    createdDate: new Date().getTime(),
  },
  {
    id: 1,
    isDone: false,
    content: "빨래 널기",
    createdDate: new Date().getTime(),
  },
  {
    id: 2,
    isDone: false,
    content: "노래 연습하기",
    createdDate: new Date().getTime(),
  },
];




function App() {

  const idRef = useRef(3);

  const[todo,setTodo] = useState(mockTodo);  //todo->할일들의 리스트->객체들의 배열

  const onCreate = (content) => {  //할일 리스트에 추가해줘야해
    const newItem = {
        id : idRef.current,
        content,
        isDone : false,
        createDate : new Date().getTime()
    };

    setTodo([newItem,...todo]);  //기존 할일 리스트에 새로우누 할일 추가
    idRef.current += 1;  //리스트에 넣은 후 id값 1증가 시킴
  }

  

// isDone => false->true
  function onUpdate(targetId) {
    setTodo(todo.map((item)=>{

      if(item.id === targetId) {
        return {...item, isDone : !item.isDone};
      }else {
        return item;
      }
      
    }
  
  )
);
  }

  //할일 객체 삭제 함수 -> 삭제해야 할 할일 객체를 제외하는 필터링 함수

  function onDelete(targetId){

    setTodo(
    todo.filter((item) =>
      item.id !== targetId  //삭제 해야 할 아이디 할일 객체를 제외한 할일 객체만 배열로 생성
    )
  );
  }

  return (
    <div className="App">
      
    <Header />
    <TodoEditor onCreate={onCreate}/>
    <TodoList todo={todo} onUpdate={onUpdate} onDelete={onDelete}/>

    </div>
  );
}

export default App;
