// function processSingleOrder(orderId){
//     return new Promise(resolve => {
//         const processTime=500+Math.random()*100+2000;
//         setTimeout(()=>{
//             resolve({
//                 orderId,
//                 status:'processed',
//                 processTime:Math.round(processTime)
//             });
//         },processTime)
//     });
// }
// const orderBatch=['order201','order202','order203','order204'];
// Promise.race(orderBatch.map(processSingleOrder))
// .then(results=>{
//     console.log('All orders Processed:');
//     console.table(results);
//     const totalTime=results.reduce((sum,order)=>
//     sum+order.processTime,0);
//     console.log(`Total Processing Time:${totalTime}ms`);
// }).catch(error=>{
//     console.error('Batch processing failed:',error);
// });

// const obj={
//     name:"Alice",
//     greet:()=>{
//         console.log("Hello World!")
//     }
// }
// obj.greet();

const obj = '{"name": "Alice", "age": 30 }';
const output = JSON.parse(obj);
console.log(output.name);