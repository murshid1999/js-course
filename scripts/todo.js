const todo = [];



function renderList(){
    let html_str= ''
    
    for(i=0;i<=todo.length-1;i++){
        const todoObj = todo[i]
        const {name ,dueDate} = todoObj

        const html = `<div class="paraLine">${name}</div>  
                    <div>${dueDate}</div>
                    <div><button class="deleteBtn" onclick = "DeletRow(${i})">Delete</button></div>`

        html_str+=html
    }
    document.querySelector('.js-container').innerHTML = html_str|| ``;    
}


function add(){
    const inputEl = document.querySelector('.valueInput')
    const dat = document.querySelector('.jsdate')
    name = inputEl.value
    dueDate = dat.value
    if (!name) return
    todo.push({name,dueDate});
    inputEl.value = '';
    dat.value = ''
    renderList()
}

function DeletRow(ele){
    todo.splice(ele,1)
    renderList()
}
renderList()
