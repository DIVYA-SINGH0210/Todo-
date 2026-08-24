const inp=document.querySelector('input')
const btn=document.querySelector('.addBtn')
const mainContainer=document.querySelector(".mainContainer")
const form=document.querySelector("form")
//enet propodgateion 
//cllback function
//


let todos=[];
form.addEventListener('submit',function(event){
    event.preventDefault()
    if (inp.value.trim() === "") return;
    let todo = {
        name : inp.value
    }
    todos.unshift(todo)
    displayTodo()
    mainContainer.scrollTop = 0
    form.reset()
})

function deleteTodo(index){
    todos.splice(index,1)
    displayTodo()
}

function displayTodo(){
    mainContainer.innerHTML = ""
    todos.forEach((todo,index) => {
       const mainDiv = document.createElement("div")
       mainDiv.classList.add("smallCard")
       const para = document.createElement("p")
       para.textContent = todo.name
       const deleteBtn = document.createElement("button")
       deleteBtn.textContent = "Delete"
       deleteBtn.classList.add("deleteTodo")
       mainDiv.append(para,deleteBtn)
       mainContainer.appendChild(mainDiv)
       deleteBtn.addEventListener('click',function(){
        deleteTodo(index)
       })


    })
}



//create element 
//text content 
// 