const array1 = [1, 2 , 3, 4];
const array2= [7, 6, 5, 4];

function merging() {
    let mergelist = array1.concat(array2);
    document.getElementById("list").innerHTML="After Merge: " +mergelist;

    let ascending = mergelist.sort(function(a,b){return a-b});
    document.getElementById("ascending").innerHTML="List of Ascending: " + ascending ;
    let descending = mergelist.sort(function(a,b){return b-a});
    document.getElementById("descending").innerHTML="list of Descending: " + descending ;
}