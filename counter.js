const decreasebtn = document.body.firstElementChild.nextElementSibling.children[0]
const resetbtn = document.body.firstElementChild.nextElementSibling.children[1]
const increasebtn = document.body.firstElementChild.nextElementSibling.children[2]
const counti = document.body.firstElementChild
let count = 0;



increasebtn.onclick = function(){
    count++;
    counti.textContent = count;
}

decreasebtn.onclick = function(){
    count--;
    counti.textContent = count;
}

resetbtn.onclick = function(){
    count = 0;
    counti.textContent = count;
}