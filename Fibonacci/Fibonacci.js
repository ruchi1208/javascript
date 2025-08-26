function fibonacci(){
    let num = document.getElementById("n").value;
    let a = 0;
    let b = 1;
    let c; 

    for(let i = 2; i<num; i++){
        c=a+b;
        a=b;
        b=c;
    }
    document.getElementById("result").innerHTML= c
   
}