import './TodoList.css'
import TodoItem from "./TodoItem";
import { useState } from 'react';




function TodoList({todo,onUpdate,onDelete}) {

    const[search,setSearch] =useState("");

    function onChangeSearch(e){
        setSearch(e.target.value);
    }

    function getSearchResult() {

        if(search ==="") {
            return todo;
        }else {  //filtering된 todo를 반환해야 하다

       return todo.filter((item) => item.content.toLowerCase().includes(search).toLowerCase());
             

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