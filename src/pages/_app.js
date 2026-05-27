import Alert from "@/components/Alert/Alert";
import AuthProvider from "@/Context/AuthContext";
import "@/styles/globals.css";
import { useState } from "react";

export default function App({ Component, pageProps }) {
  const [alertMessage , setAlertMessage] = useState("")
  const [alertStatus , setAlertStatus] = useState(true)
  
  return (
    <AuthProvider>
      <Component {...pageProps} setAlertStatus={setAlertStatus} setAlertMessage={setAlertMessage}/>
      {alertMessage && <Alert alertStatus={alertStatus} alertMessage={alertMessage}  setAlertMessage={setAlertMessage}/>}
    </AuthProvider>    
  )
}
