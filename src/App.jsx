import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Day1Page from './pages/Day1Page';
import Day2Page from './pages/Day2Page';
import Day3Page from './pages/Day3Page';
import Day4page from './pages/Day4Page';
import Day5Page from './pages/Day5Page';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Day1Page />} />
        <Route path="/day-2" element={<Day2Page />} />
          <Route path="/day-3" element={<Day3Page />} />
          <Route path="/day-4" element={<Day4page />} />
          <Route path="/day-5" element={<Day5Page />} />
      </Routes>
    </BrowserRouter>
  );
}