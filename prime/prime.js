function prime(){
    let number = document.getElementById("n").value;
    let a = true;
    for(let i=2; i<number; i++){
        if(number % i == 0){
            a = false;
        }
    }
    if(a == true){
        document.getElementById("result").innerHTML= "It Is a Prime Number."
    } else{
        document.getElementById("result").innerHTML= "It Is Not Prime Number."
    }
}

