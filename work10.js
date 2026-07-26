console.log("Name: Ankit Adhikari");
console.log("Roll: 15");

let name="Ankit";

let marks=[34,66,88];
let total=0;
for(let i=0;i<3;i++){
    total+=marks[i];
}
let average=total/marks.length;

console.log("Student Name: ", name);
console.log("Total Marks: ", total);
console.log("Average: ", average);

if(average>40){
    console.log("Result: Passed");
}
else{
    console.log("Result: Failed");
}

