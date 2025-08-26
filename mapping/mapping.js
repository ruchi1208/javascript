const arra = [];

function double(){
    let num = document.getElementById("n").value;
    arra.push(num);
    document.getElementById("dou").innerHTML= "Number is: " +arra;

    let newnum = arra.map((nextvalue) => nextvalue * 2);
    document.getElementById("d").innerHTML= "Double of Number: " +newnum;
}