const array1 = ["apple", "banana" , "grapes", "kiwi"];
const array2= ["chicoo", "orange", "kiwi", "berry", "grapes", "apple", "banana"];

function common(){
    let result = array1.filter((value) => array2.includes(value));
    document.getElementById("result").innerHTML="After: " +result;
}