let arrCost = [100, 200, 300, 400];

for (let a of arrCost) {
     console.log(a);
}

for (let index in arrCost) {
    console.log(index);
}
let total = 0;
for(let i=0;i<=arrCost.length;i++){
    if(i%2==0){
        total+=arrCost[i];
    }
}




      
    




