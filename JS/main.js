let form = document.querySelector('#form');
form.addEventListener('submit', function (e) {

    let input = document.querySelector('#input');
    let result = document.querySelector('#result');

    if (input.value == '') {

        alert('Enter value');

    } else {

        let li = document.createElement('li');
        li.innerHTML = input.value;
        result.appendChild(li);
        input.value = ""
        
        let button = document.createElement('button');
        button.innerHTML ='delete' ;
        button.className= 'btn btn-danger'
        
        let div = document.createElement('div');
        div.className ='div1 d-flex align-items-center justify-content-between mt-3'
        div.appendChild(li);
        div.appendChild(button);
        result.appendChild(div);
        
        button.addEventListener('click',function(){
            div.remove();
    
        })
        e.preventDefault();
    }



})