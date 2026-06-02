
const add=document.getElementById("add");
let demo = document.getElementById("demo");
let element=document.getElementById('element');

let todo = []
add.addEventListener("click",()=>{
    
    todo.push(demo.value);
    window.localStorage.setItem("todos", JSON.stringify(todo));
    let p = document.createElement("p");
    p.textContent = demo.value;
    element.appendChild(p);
    demo.value = "";
    
    p.addEventListener("click",()=>{
        p.style.textDecoration = "line-through";
    });

    

});
