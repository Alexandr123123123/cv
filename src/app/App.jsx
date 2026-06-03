import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CvPage } from '../pages/CvPage/CvPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CvPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
