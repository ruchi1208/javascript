const sort=[];

function sorting(){
    let num = document.getElementById("n").value;
    array.push(num);
    document.getElementById("list").innerHTML="List of Number: "+array;

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML="List of Ascending: " + ascending ;
    let descending = array.sort(function(a,b){return b-a});
    document.getElementById("descending").innerHTML="list of Descending: " + descending ;
}