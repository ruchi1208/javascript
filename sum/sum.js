const array = [];

function average(){
    let num = document.getElementById("n").value;
    array.push(num);
    document.getElementById("list").innerHTML="list of Number: " +array;

    let sum = 0;
    for(let i= 0; i<array.length; i++){
        sum += parseInt(array[i]);
    }
    document.getElementById("sum").innerHTML="Sum of numbers: " +sum;
    let ave = sum / array.length;
    document.getElementById("avg").innerHTML="Average of Numbers: " +ave;
}