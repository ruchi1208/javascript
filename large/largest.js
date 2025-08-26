const array=[]

function largest(){
    let num = document.getElementById("n").value;
    array.push(num);
     document.getElementById("list").innerHTML="number: " + array ;
    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML="ascending list: " +ascending;

    let small = ascending[0];
    document.getElementById("small").innerHTML="Smallest number is: " +small;

    let large = ascending[ascending.length-1];
    document.getElementById("large").innerHTML="Largest number is: " + large;
}