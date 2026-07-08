let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function saveTask(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function displayTasks(data=tasks){

taskList.innerHTML="";

data.forEach((task,index)=>{

taskList.innerHTML+=`

<li class="${task.completed ? 'completed':''}">

<div class="left">

<input
type="checkbox"
${task.completed?"checked":""}
onclick="toggleTask(${index})">

<div class="task">

<h3>${task.name}</h3>

<p>
📅 ${task.date || "No Date"} |
⏰ ${task.time || "No Time"}
</p>

</div>

</div>

<div class="actions">

<button class="edit" onclick="editTask(${index})">

<i class="fa-solid fa-pen"></i>

</button>

<button class="delete" onclick="deleteTask(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</li>

`;

});

saveTask();

}

displayTasks();

function addTask(){

const name=document.getElementById("taskInput").value;

const date=document.getElementById("taskDate").value;

const time=document.getElementById("taskTime").value;

if(name===""){

alert("Enter Task");

return;

}

tasks.push({

name,

date,

time,

completed:false

});

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";
document.getElementById("taskTime").value="";

displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

displayTasks();

}

function editTask(index){

let newTask=prompt("Edit Task",tasks[index].name);

if(newTask!=null && newTask!=""){

tasks[index].name=newTask;

displayTasks();

}

}

function searchTask(){

let value=document.getElementById("search").value.toLowerCase();

let filtered=tasks.filter(task=>task.name.toLowerCase().includes(value));

displayTasks(filtered);

}

function filterTask(){

let value=document.getElementById("filter").value;

if(value==="completed"){

displayTasks(tasks.filter(task=>task.completed));

}

else if(value==="pending"){

displayTasks(tasks.filter(task=>!task.completed));

}

else{

displayTasks(tasks);

}

}