

// function oddeven(){
//     let num = document.getElementById("n").value;
//     array.push(num);
//     document.getElementById("list").innerHTML="number: " + JSON.stringify(array);
//     let even = array.filter((x)=> x %2 == 0);
//     document.getElementById("even").innerHTML="Even Number is: " + JSON.stringify(even);
//     let odd = array.filter((x)=> x %2 !== 0);
//     document.getElementById("odd").innerHTML="Odd Number is: " + JSON.stringify(odd);
// }

const array=[];
const even = [];
const odd = [];

function oddeven(){
    let num = document.getElementById("n").value;
    array.push(num);
  document.getElementById("list").innerHTML="number: " + JSON.stringify(array);
    
    if(num % 2 == 0){
        even.push(num);
    } else {
        odd.push(num);
    }
    
    document.getElementById("even").innerHTML="Even Number is: " + JSON.stringify(even);
    document.getElementById("odd").innerHTML="Odd Number is: " + JSON.stringify(odd);
}
