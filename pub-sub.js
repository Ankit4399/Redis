const redis = require("redis")

const client = redis.createClient({
    host : "localhost",
    port :6379
})
client.on("error",(err)=>{
    console.log("client error occurred",err); 
});

async function redispubsub(){
    try{
        await client.connect();

        //pub(client)-> send messages -> channel -> where subscribers are listening
        //first create a subcriber(duplicate client) then connect it .it shares same redis connection as client.
        //then subscribe a channel
        //then publish some messages to it from publisher client
        //at end unsubcribe that channel and quit duplicate client connection

        // const subscriber =  client.duplicate(); //create a duplicate -> shares same connection as client.
        // await subscriber.connect()

        // await subscriber.subscribe("dummy-channel" , (message,channel)=>{
        //     console.log(`recieved messsage from ${channel} : ${message}`);
        // })

        // await client.publish('dummy-channel',"some dummy data to publisher")
        // await client.publish('dummy-channel',"some new message from publisher")

        // await new Promise((resolve) => setTimeout(resolve,1000))

        // await subscriber.unsubscribe("dummy-channel");
        // await subscriber.quit();

         //**************pipelining & transactions ************/
        const multi = client.multi();

        multi.set("key-transaction1", "value1");
        multi.set("key-transaction2", "value2");
        multi.get("key-transaction1");
        multi.get("key-transaction2");

        const results = await multi.exec();
        console.log(results);

        const pipeline = client.multi();
        multi.set("key-pipeline1", "value1");
        multi.set("key-pipeline2", "value2");
        multi.get("key-pipeline1");
        multi.get("key-pipeline2");

        const pipelineresults = await multi.exec();
        console.log(pipelineresults);

        //batch data operation ->
        const pipelineOne = client.multi()

        for(let i =0 ;i<1000; i++){
            pipeline.set(`user:${i}:action`, `Action ${i}`)
        }

        await pipelineOne.exec()

        const dummyExample = client.multi()
        multi.decrBy('account:1234:balance', 100)
        multi.incrBy('account:0000:balance', 100)

        const finalresults = await multi.exec()

       const cartExample = client.multi()
       multi.hIncrBy('cart:1234', 'item_count', 1)
       multi.hIncrBy('cart:1234', 'total_price', 10)

       await multi.exec()

        
    }catch (error) {
        console.log(error);
    }finally{
        client.quit();
    }
}

redispubsub();