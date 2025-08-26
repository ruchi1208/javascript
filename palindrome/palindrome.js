function palindrome(){
    let name = document.getElementById("name").value;
    let reverse = name.split("").reverse().join("")
    
    if(name == reverse) {
        document.getElementById("word").innerHTML = "This Is Palindrome word."
    } else {
        document.getElementById("word").innerHTML = "This Is Not Palindrome word."
    }
}