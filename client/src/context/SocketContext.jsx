import { useState } from "react";
import { createContext } from "react";
import { io } from "socket.io-client";
// eslint-disable-next-line react-refresh/only-export-components
export const SocketContext = createContext(null);

import {API_URL} from "../utils/env"

const SocketContextWrapper = ({
  children
}) => {

  const [socket] = useState(io(API_URL));
  
  socket.on("connected",()=>{
    console.log("server connected from context wrapper")
  })

  return (
    <SocketContext.Provider value={{
      socket
    }} >
      {children}
    </SocketContext.Provider>
  )
}

export default SocketContextWrapper;
