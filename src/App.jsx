import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MoodTracker from './pages/MoodTracker';
import PeriodTracker from './pages/PeriodTracker';
import PamperMode from './pages/PamperMode';
import Safety from './pages/Safety';
import OutfitIdeas from './pages/OutfitIdeas';
import DailyQuotes from './pages/DailyQuotes';
import AIFriend from './pages/AIFriend';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/mood" element={<MoodTracker />} />
                    <Route path="/period" element={<PeriodTracker />} />
                    <Route path="/pamper" element={<PamperMode />} />
                    <Route path="/safety" element={<Safety />} />
                    <Route path="/outfits" element={<OutfitIdeas />} />
                    <Route path="/quotes" element={<DailyQuotes />} />
                    <Route path="/friend" element={<AIFriend />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
