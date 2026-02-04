let Money[100,200,300,400];
let tong=0;
for(let index in Money{
    console.log(Money[index]);
})
for(let element of Money){
    console.log(element);
}
for(let i=0;i<Money.length;i+2){
    tong+=Money[i];
}
console.log(tong);