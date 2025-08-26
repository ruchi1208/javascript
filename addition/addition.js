function addition(){
    let a =  parseInt(document.getElementById("v1").value);
    let b =  parseInt(document.getElementById("v2").value);
    let result = a+b;
    document.getElementById("res").innerHTML = "Addition Of TWo Numbers :- " + result ;
}
function  substraction(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let result = a-b;
    document.getElementById("res").innerHTML = "Substraction of Two Numbers:- " + result;
}
function multiplication(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let result = a*b;
    document.getElementById("res").innerHTML = "Multiplication of Two Numners:- " +result;
}
function division(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let result = a/b;
    document.getElementById("res").innerHTML = "Division of Two Numners:- " +result;

}