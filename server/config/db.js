const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    isConnected = true;
    console.log(`MongoDB 已连接: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB 连接错误: ${error.message}`);
    console.log('服务器将继续运行，但数据库功能不可用');
  }
};

const getDBStatus = () => isConnected;

module.exports = { connectDB, getDBStatus };
