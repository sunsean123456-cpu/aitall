import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const currentLang = i18n.language || 'zh';

  const switchLang = (lang: string) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949M3 20l1.395-6.002A9.003 9.003 0 0112 12a9.003 9.003 0 017.605 5.998L21 20z" />
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Echo
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link to="/" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/explore" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {t('nav.explore')}
            </Link>
            <Link to="/hot-insights" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {t('nav.trending')}
            </Link>
            <Link to="/ai-cases" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {t('nav.cases')}
            </Link>
            <Link to="/creators" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {t('nav.creators')}
            </Link>
            <Link to="/my-space" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              {t('nav.myspace')}
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{currentLang === 'zh' ? '中文' : 'EN'}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  <button
                    onClick={() => switchLang('zh')}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${currentLang === 'zh' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                  >
                    🇨🇳 中文
                  </button>
                  <button
                    onClick={() => switchLang('en')}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${currentLang === 'en' ? 'text-blue-600 font-medium' : 'text-gray-700'}`}
                  >
                    🇺🇸 English
                  </button>
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            {isLoggedIn ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/publish" className="px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:opacity-90 transition-opacity">
                  + {t('publish.title')}
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden md:inline-flex px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register"
                  className="hidden md:inline-flex px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:opacity-90 transition-opacity"
                >
                  {t('nav.register')}
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-lg">
                {t('nav.home')}
              </Link>
              <Link to="/explore" onClick={() => setMobileOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-lg">
                {t('nav.explore')}
              </Link>
              <Link to="/hot-insights" onClick={() => setMobileOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-lg">
                {t('nav.trending')}
              </Link>
              <Link to="/ai-cases" onClick={() => setMobileOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-lg">
                {t('nav.cases')}
              </Link>
              <Link to="/creators" onClick={() => setMobileOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-lg">
                {t('nav.creators')}
              </Link>
              <Link to="/my-space" onClick={() => setMobileOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 rounded-lg">
                {t('nav.myspace')}
              </Link>
              <div className="flex gap-2 mt-3 px-4">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 py-2 text-sm font-medium text-center text-gray-700 border border-gray-200 rounded-full">
                  {t('nav.login')}
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 py-2 text-sm font-medium text-center text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
                  {t('nav.register')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
