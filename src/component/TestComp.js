import { useReducer } from "react";

function reducer(state,action) {  //상태변화 함수
    // if(action.type ==="INCREASE") {
    //    return  state + action.data;
    // }else if(action.type ==="DECREASE"){
    //               return  state - action.data;
    //             }

    switch(action.type){
        case "+":
            return state +action.data;
        case "-":
             return state -action.data;
        default:
            return 0;       
    }

}
function TestComp() {

    const [count,dispatch] =useReducer(reducer,0);
//dispatch 상태변화 촉발 함수
    


    return(

        <>
    <div>
    <h4>{count}</h4>

    </div>

    <div>
<button onClick={()=>dispatch({type:"+",data:1})}>+</button>
<button onClick={()=>dispatch({type:"-",data:1})}>-</button>
<button onClick={()=>dispatch({type:"0"})}>-</button>



    </div>
</>
    );
}

export default TestComp;