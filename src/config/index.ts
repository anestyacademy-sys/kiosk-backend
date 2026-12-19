import dotenv from 'dotenv';
dotenv.config();


export const config = {
    port: parseInt( process.env.PORT || '5000' ),
    nodeEnv: process.env.NODE_ENV || 'development',
    mongodb_url: process.env.MONGODB_URL || 'mongodb+srv://anestyacademy_db_user:cimcNvapXwsuJMGJ@cluster0.a8fvk4p.mongodb.net/',
    jwtSecret: process.env.JWT_SECRET || 'AZNHDNETGGGZUUDNNDDUUSNSHEHEHHEBDBDHZ',
    jwtExpireIn: process.env.JWT_EXPIRES_IN || '7d'
}