import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import StoriesPage from './pages/StoriesPage';
import StoryReaderPage from './pages/StoryReaderPage';
import GamesPage from './pages/GamesPage';
import PuzzlesPage from './pages/PuzzlesPage';
import SudokuPage from './pages/SudokuPage';
import PlaceholderPage from './pages/PlaceholderPage';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1E1B3A]">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/stories/:storyId" element={<StoryReaderPage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/puzzles" element={<PuzzlesPage />} />
        <Route path="/sudoku" element={<SudokuPage />} />
        <Route path="/about" element={<PlaceholderPage isAbout />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
