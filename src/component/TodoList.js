import './TodoList.css'
import TodoItem from "./TodoItem";
import { useContext, useState } from 'react';
import { TodoContext } from '../App';




function TodoList() {

    const[search,setSearch] =useState("");

  
       const {todo,onUpdate,onDelete} = useContext(TodoContext);
      
        
    
    

    function onChangeSearch(e){
        setSearch(e.target.value);
    }

    function getSearchResult() {

        if(search ==="") {
            return todo;
        }else {  //filtering된 todo를 반환해야 하다

       return todo.filter((item) => item.content.toLowerCase().includes(search.toLowerCase()));
             

        }

         
    }

    return (
        <div className="TodoList">

             <h4>새로운 TodoList 📢</h4>

        
        <input value={search} onChange={onChangeSearch} className="searchbar" placeholder=" 검색어를 입력하세요"></input>
        <div className="list_wrapper">
            {
                getSearchResult().map(
                    (item) =>(
                    <TodoItem key={item.id}  onUpdate={onUpdate} {...item} onDelete={onDelete}/>
                    
                )
                )


            }


        </div>
        
        
        
        </div>


    );
}

export default TodoList;