function addMenuItem(){
  let item = document.getElementById("new-item").value;
  
  if(item.trim() === ""){
    alert("Please enter a valid item!");
    return;
  }
  
  let li = document.createElement("li");
  li.textContent = item;
  
  document.getElementById("special-menu").appendChild(li);
  
  document.getElementById("new-item").value = "";
}