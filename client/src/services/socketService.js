import { io } from "socket.io-client"; const url=(process.env.NEXT_PUBLIC_API_URL||"http://localhost:5000/api").replace(/\/api$/,""); export const socket=io(url,{autoConnect:false});
