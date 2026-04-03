import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

 const sequelize = new Sequelize (
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host:process.env.DB_HOST,
        dialect: 'mysql'
    }
 ) 

 export const connectToDatabase = async () => {
    try{
        await sequelize.authenticate();
        console.log('connection has been established successfully');
        return { success:true , message:' connection to database has been successfull ' }
    }

    catch (error) {
        console.log('unable to connect to the database ');
        return { success:false , message: 'unable to connect to the database '};
    }
 }

 export default sequelize