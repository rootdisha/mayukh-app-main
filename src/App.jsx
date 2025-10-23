import { useState, useEffect } from 'react';
import './App.css';
import Allroutes from './AllRoutes/Allroutes';
import Loader from './Components/Loader';
import CallButton from './Components/CallButton';
import Top from './Components/Top';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000); // fallback timeout
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <Loader onFinish={() => setLoading(false)} />
      ) : (
        <>
        <Top />
          <Allroutes />
          <CallButton />
        </>
      )}
    </>
  );
}

export default App;
