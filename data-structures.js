const redis = require('redis');

const client = redis.createClient({
    host : "localhost",
    port : 6379
});

client.on("error",(err)=>{
    console.log("client error occurred",err); 
});

async function redisDataStructures(){
    try {
        await client.connect();
        //*****  STRINGS -> SET,GET,MSET,MGET  ******/
        // await client.set("user:name","ankit");
        // const extractvalue = await client.get("user:name")
        // console.log(extractvalue);

        // await client.mSet([
        //     "user:name","ankit",
        //     "user:age","60",
        //     "user:country","india"
        // ])
        // const [name,age,country] = await client.mGet(["user:name","user:age","user:country"])
        // console.log([name,age,country]);

        //*****  LISTS -> LPUSH,RPUSH,LPOP,RPOP,LRANGE  ******/

        // await client.lPush("notes",["note1","note2","note3"])
        // const extractlist = await client.lRange("notes",0,-1);
        // console.log(extractlist);
        //lpop -> delete one element from left 
        //lrange -> extract element upto a certain range

        //******SETS -> SADD, SMEMBERS, SISMEMBER, SREM ******/

        // await client.sAdd("user:nickname",["ankit","abc","xyz"])
        // const getallmembers = await client.sMembers("user:nickname")
        // console.log(getallmembers);

        // const ismember = await client.sIsMember("user:nickname","xyz")
        // console.log(ismember);
        // await client.sRem("user:nickname","abc")
        // const remainingmembers = await client.sMembers("user:nickname")
        // console.log(remainingmembers);

        ///***** HASHES -> HSET, HGET, HGETALL, HDEL ******/

        await client.hSet("product",{
            name: "product-1",
            description : "description for product1",
            rating : 5
        });
        const getproductrating = await client.hGet("product","rating");
        console.log(getproductrating);

        const getproductdetails = await client.hGetAll("product")
        console.log(getproductdetails);

        await client.hDel("product","rating")
        const getproductdetailsafterremoval = await client.hGetAll("product")
        console.log(getproductdetailsafterremoval);
        
        
    } catch (error) {
        console.log(error);
    }finally{
        client.quit();
    }
}

redisDataStructures();

