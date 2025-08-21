const express = require('express');
const NodeCache = require('node-cache');

const app=express();
const PORT=process.env.PORT || 3000;

const cache = new NodeCache({stdTTL:60});

// dummy DB call

function getDataFromDB(userId){
    console.log('fetching data from DB');
    return {id:userId,name:"test"};
}

app.get('/user/:id',(req,res)=>{
    const userId = req.params.id;

    const cachedUser=cache.get(userId);

    if(cachedUser){
        console.log('Retrive from cached memory');
       return res.json(cachedUser);
    }

    // retrive from DB
    const user=getDataFromDB(userId);

    // saved to in memory cache
    cache.set(userId,user);

    res.json(user);
});


app.listen(PORT,()=>{console.log(`app running on the port ${PORT}`)})