import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Connecting to backend...');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error connecting to backend');
        }
        return response.json();
      })
      .then((data) => setMessage(data.message))
      .catch((error) => {console.error(error); setMessage('Error connecting to backend')});
  }, []);

  return (
    <>
      <h1>Uncharted </h1>
      <p>The world is yours to discover</p>
      <p>{message}</p>  
    </>
  )
}

export default App
