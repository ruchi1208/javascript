const array = ["apple", "orange", "kiwi", "apple", "grapes"];
   

function remove(){
let rem = [...new Set(array)]
    document.getElementById("set").innerHTML="After Remove Duplicate: "+rem;
}