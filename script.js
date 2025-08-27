function addtask(){
    const title= document.getElementById("title").value;
    const taskdesc=document.getElementById("taskdesc").value;
    if(!title || !taskdesc){
        alert("PLEASE FILL ALL DETAILS");
    return;
}
const createdate=new Date().toLocaleDateString();
const taskdiv=createTaskElement(title,taskdesc,createdate,false);
document.getElementById("listcontaineru").appendChild(taskdiv);
 document.getElementById("title").value = "";
  document.getElementById("taskdesc").value = "";
}
function createTaskElement(title,taskdesc,createdate,iscompleted){
    const taskdiv=document.createElement("div")
    taskdiv.className = "tasklist";
    if(iscompleted) taskdiv.classList.add("Completed");
    const checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.checked = iscompleted;
checkbox.onchange = function () {
    if (checkbox.checked) {
      moveToCompleted(taskdiv);
    } else {
      moveToUpcoming(taskdiv);
    }
  };
   const h4 = document.createElement("h4");
  h4.appendChild(checkbox);
  h4.appendChild(document.createTextNode(" " + title));
  const para = document.createElement("p");
  para.textContent = taskdesc;
  const dateDiv = document.createElement("div");
  dateDiv.className = "date";
  dateDiv.innerHTML = `<p>Created on: ${createdate}</p>`;
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = function () {
    deleteTask(deleteBtn);
  };
  taskdiv.appendChild(h4);
  taskdiv.appendChild(para);
  taskdiv.appendChild(dateDiv);
  taskdiv.appendChild(deleteBtn);
  return taskdiv;
}
function moveToCompleted(taskdiv) {
  const completedSection = document.getElementById("listcontainerc");
  taskdiv.classList.add("Completed");
  completedSection.appendChild(taskdiv);
}
function moveToUpcoming(taskdiv) {
  const taskList = document.getElementById("listcontaineru");
  taskdiv.classList.remove("Completed");
  taskList.appendChild(taskdiv);
}
function deleteTask(button) {
  const task = button.parentElement.remove();
}