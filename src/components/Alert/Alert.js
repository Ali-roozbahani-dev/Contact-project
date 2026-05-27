import styles from "@/styles/alert.module.css"
import { useEffect } from 'react';

export default function Alert({ alertMessage , setAlertMessage , alertStatus}) {  

  useEffect(() => {
    const timer = setTimeout(() => {
      setAlertMessage("")
    }, 3000);
    
    
    return () => clearTimeout(timer);
  }, []);

  if (!alertMessage.length) return null;

  return (
    <div className={styles.alertCard}>
      <p className={alertStatus ? styles.successAlert : styles.failedAlert}>
        {alertMessage}
      </p>
    </div>
  );
}
