const mongoose=require('mongoose')

const connection=async()=>{
    try{
        await mongoose.connect('mongodb+srv://shraddha_db:shraddha@cluster0.rz7xkop.mongodb.net/UserDB')
        console.log(mongoose.Connection.readystate);
        console.log("DB connection successfully Done....");
        
        

    }catch(err)
    {
        console.log(mongoose.connection.readyState);
        console.log("DB Connection Failed..+err");
        
        

    }
}

connection()
module.exports=connection;