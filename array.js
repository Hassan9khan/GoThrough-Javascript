// let marks = [86 ,96, 90, 86, 45]
// console.log(marks);
// marks[3] = "yy"
// console.log(marks);

// let hero = ["ironman" , "spiderman" , "captain" , "hulk" , "thor"]
// console.log(hero);
// for (let i = 0; i < hero.length; i++) {
//     console.log(hero[i].toUpperCase());
// }

// let cities = ["karachi" , "hyderabad", "lahore"]
// for(let city of cities){
// console.log(city.toUpperCase());
// }

// let marks = [86 ,99, 90, 86, 45]
// let sum = 0
// for (let i = 0; i < marks.length; i++) {
//   sum += marks[i];
// }
// console.log(sum);
// let avg = sum / marks.length
// console.log(avg);

// const numbers = [1, 2, 3, 4, 5];
// let sum = 0;
// for (let i = 0; i < marks.length; i++) {
//   sum += numbers[i] 
// }
// console.log(sum);


// let marks = [86 ,99, 90, 86, 45]
// let sum = 0
// for(let val of marks){
//     sum += val
// }
// let avg = sum / marks.length
// console.log(avg);


// let items = [300 , 328 , 340 , 893 , 543]
// for (let i = 0; i < items.length; i++) {
//     let offer = items[i] / 10
//     let real = items[i] - offer     
//     console.log(real);
// }

// let items = [300 , 328 , 340 , 893 , 543]
// let offer = 0
// for (let i = 0; i < items.length; i++) {
//     offer = items[i] - (items[i] / 10) 
//     console.log(`Actual Value ${items[i]}`);
//     console.log(`After Discount ${offer}`);
    
// }

let items = [300 , 328 , 340 , 893 , 543]
for (let i = 0; i < items.length; i++) {
    let offer = items[i] / 10 
    items[i] -= offer        
}
console.log(items);
