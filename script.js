const input=document.getElementById("input");
const form=document.getElementById("form");
const todoList=document.getElementById("todo-list");

let todo=[];


function renderTodo(){
    todoList.innerHTML = "";
    todo.forEach((task)=>{
        const li=document.createElement("li");
        li.textContent=task;
        todoList.appendChild(li);
    })
}

function addTodo(){
    let task=input.value.trim();
    if(task===""){
        input.style.outline="2px solid red";
        input.style.outlineOffset="0px"
        input.value="";
        return;
    }
    input.style.outline="";
    input.style.outlineOffset="";
    todo.push(task);
    input.value="";
    renderTodo();
}

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    addTodo();
})
