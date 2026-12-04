import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Day1Page from './pages/Day1Page';
import Day2Page from './pages/Day2Page';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Day1Page />} />
        <Route path="/day-2" element={<Day2Page />} />
      </Routes>
    </BrowserRouter>
  );
}