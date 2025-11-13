const redis = require('redis')

const client = redis.createClient({
    host : 'localhost',
    port : 6379
})

//event listener
client.on("error",(err)=>{
    console.log("client errror occurred",err);
})

async function redisconnection(){
    try {
        await client.connect();
        console.log("redis connected successfully");
        await client.set("key","value");
        const extractedvalue = await client.get("key")
        console.log(extractedvalue);
        // number of deleted keys
        const deletedCount = await client.del("key")
        console.log(deletedCount);
        
        await client.set("count","100");
        const incrementedValue = await client.incr("count");
        console.log(incrementedValue);

        const decrementedValue = await client.decr("count");
        console.log(decrementedValue);
        await client.decr("count");
        await client.decr("count");
        await client.decr("count");
        console.log(await client.get("count"));
        

    } catch (error) {
        console.error("could not connect to redis",error);
    }
    finally{
        await client.quit();
    }
}

redisconnection();