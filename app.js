let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let input=document.querySelector("input");
// add event to the button 
btn.addEventListener("click",function(){
    let task= input.value;
    let delbtn=document.createElement("button");
    delbtn.innerText="Delete";
    delbtn.classList.add("delete");// classList.add is used to add a class to the element for styling purpose
    let li=ul.appendChild(document.createElement("li"));
    li.innerText=task;
    li.appendChild(delbtn);
    input.value=""; // Clear the input field
})
/*let delbtns=document.querySelectorAll(".delete");
for(let i=0;i<delbtns.length;i++){
    delbtns[i].addEventListener("click",function(){
        let par=this.parentElement;
        par.remove();
    })
}
*/// this causes event trap and we are not able tp apply delete as it already does its job so new task which is being entered does not works for this delete button as it is not present in the dom at the time of event listener is being added so we will use event delegation so we use event delegation to solve this problem
ul.addEventListener("click",function(){
    if(event.target.nodeName==="BUTTON" && event.target.classList.contains("delete")){
        let par=event.target.parentElement;
        par.remove();
    }
});