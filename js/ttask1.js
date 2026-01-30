function processSingleOrder(orderId){
    return new Promise(resolve => {
        const processTime=500+Math.random()*100+2000;
        setTimeout(()=>{
            resolve({
                orderId,
                status:'processed',
                processTime:Math.round(processTime)
            });
        },processTime)
    });
}
const orderBatch=['order101','order102','order103','order104'];
Promise.all(orderBatch.map(processSingleOrder))
.then(results=>{
    console.log('All orders Processed:');
    console.table(results);
    const totalTime=results.reduce((sum,order)=>
    sum+order.processTime,0);
    console.log(`Total Processing Time:${totalTime}ms`);
})
.catch(error=>{
    console.error('Batch processing failed:',error);
});