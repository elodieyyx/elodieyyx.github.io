import React, { useCallback, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loading from './pages/Loading/Loading';
import Home from './pages/Home/Home';

function App() {
  const [loading, setLoading] = useState(true);
  const handleLoadingFinish = useCallback(() => setLoading(false), []);

  return (
    <>
      {loading && <Loading onFinish={handleLoadingFinish} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
