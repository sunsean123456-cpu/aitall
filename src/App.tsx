import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import HotInsights from './pages/HotInsights';
import AICases from './pages/AICases';
import Creators from './pages/Creators';
import MySpace from './pages/MySpace';
import Publish from './pages/Publish';
import AIOrganize from './pages/AIOrganize';
import ContentDetail from './pages/ContentDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import AuthorProfile from './pages/AuthorProfile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="hot-insights" element={<HotInsights />} />
          <Route path="ai-cases" element={<AICases />} />
          <Route path="creators" element={<Creators />} />
          <Route path="my-space" element={<MySpace />} />
          <Route path="publish" element={<Publish />} />
          <Route path="ai-organize" element={<AIOrganize />} />
          <Route path="content/:id" element={<ContentDetail />} />
          <Route path="author/:id" element={<AuthorProfile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
