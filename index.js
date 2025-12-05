// select input container whole box //
var inputbox = document.getElementById("input-container")
// selcet plus button//
var plusbutton  = document.getElementById("btnout")
//select emptybox popup//
var popup = document.getElementById("emptybox")
plusbutton.addEventListener("click",function()
{
    inputbox.style.display="block"
    popup.style.display="block";
     
    
});
// select cancel btn//

var cancel = document.getElementById("cancel");
cancel.addEventListener("click",function(event)
{
    cancel.parentElement.style.display="none"
    popup.style.display ="none";
    event.preventDefault();
});
//select total div box, add btn,name box,author box,textbox//

var total = document.getElementById("total");
var addbtn = document.getElementById("add");
var input = document.getElementById("input");
var title = document.getElementById("author");
var textbox = document.getElementById("textarea");
addbtn.addEventListener("click" ,function(event)
{
    event.preventDefault();
    
if(input.value.trim()===""||title.value.trim()===""||textbox.value.trim()===""){
    alert("Enter all field  values")
    return;
}
var div = document.createElement("div");
div.setAttribute("class","cantainer");
div.innerHTML =`<h3>${"NAME: "+input.value}</h3>
  <h2>${"Reg no:"+title.value}
         </h2>
<p>${textbox.value}
    </p>
 <button onclick="add(event)">Delete</button>`
 
         
total.append(div);

inputbox.style.display="none"
    popup.style.display="none";
//input empty box not working//

input.value="";
title.value="";
textbox.value="";

    

});

function add(event)
{
    event.target.parentElement.remove();
    
}

