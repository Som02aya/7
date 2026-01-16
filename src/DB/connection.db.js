import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "saturday_blog_app_test", 
  "root",                  
  "",                      
  {
    host: "127.0.0.1",
    port: 3306,
    dialect: "mysql",
  }
);

export default sequelize;


