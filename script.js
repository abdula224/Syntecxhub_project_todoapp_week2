

document.addEventListener("DOMContentLoaded",loadTasks);
function addTask () 
{
    
let input = 
document.getElementById("taskInput");
let taskText=
input.value.trim();
if (taskText === ""){
  alert("Enter a  valid task!");
  return;
}

/*
let taskList=document.getElementById("taskList");
let li=document.createElement("li");
li.classList.add("task");
let span=document.createElement("span");
span.innerText=taskText;
let completeBtn=document.createElement("button");
completeBtn.innerText="Complete";
completeBtn.classList.add("complete-btn");
completeBtn.onclick=
function(){
    completeBtn.classList.toggle("completed");
    li.classList.toggle("finished");

}
li.appendChild(span)
li.appendChild(completeBtn)
taskList.appendChild(li);
taskInput.value=" ";*/

let tasks=
JSON.parse(localStorage.getItem("tasks")) || [ ];
if(tasks.length>=10){
    return     alert("Task list exceeds(from 10) the container Space");
}
tasks.push({text:taskText, completed:false});
localStorage.setItem("tasks",JSON.stringify(tasks));
input.value=" ";
loadTasks();

}

function loadTasks ()
{
let list=document.getElementById("taskList");
list.innerHTML=" ";
let tasks=JSON.parse(localStorage.getItem("tasks") || "[ ]");
tasks.forEach((task,index) => {
let li= document.createElement("li");
li.className=task.completed ? "completed": " ";

li.innerHTML=`<span onclick=" toggleTask(${index}) " > ${task.text}</span>
<button class="delete-btn"  onclick="deleteTask(${index})">Delete</button>
<button class="complete-btn ${task.completed ? "done": " "}"
onclick="markComplete(${index})">${task.completed?"Done":"Complete"}</button>

`;
list.appendChild(li);
});

/*let container=document.getElementById("todoContainer");
if       (list.scrollHeight>container.clientHeight){
    alert("Task list exceeds the container Space");

}*/

}

function toggleTask(index)
{
    let tasks=JSON.parse(localStorage.getItem("tasks"));
    tasks[index].completed=!tasks[index].completed;
    localStorage.setItem("tasks",JSON.stringify(tasks));
    loadTasks();

}

/*memreduct*/
function deleteTask (index)
{
    let tasks=JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(index,1);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    loadTasks();

}
/*function toggleCompleteBtn(){
    let btn=document.getElementById("completeBtn");
    btn.classList.toggle("active");
}*/
function markComplete(index){
  let tasks=JSON.parse(localStorage.getItem("tasks") || "[ ]");
  if(!tasks || !tasks[index]) return;
  
   tasks[index].completed=!tasks[index].completed;
    localStorage.setItem("tasks",JSON.stringify(tasks));
    loadTasks();
}
