import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Workday from './pages/Workday';
import JobDetails from './pages/JobDetails';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Workday />} />
        <Route path="/oppdrag/:id" element={<JobDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
