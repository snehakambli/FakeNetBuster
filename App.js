import React, { useState } from 'react';
import LoginPage from './Login&SignUp/LoginPage';
import SignUpPage from './Login&SignUp/SignUpPage';
import HomePage from './HomePage/HomePage';
import DeepfakePage from './Deepfake/DeepfakePage';
import DeepfakeImages from './Deepfake/DeepfakeImages';
import DeepfakeVideos from './Deepfake/DeepfakeVideos';
import DocumentsPage from './Documents/DocumentsPage';
import CertificatesPage from './Certificates/CertificatesPage';
import NewsPage from './News/NewsPage';

function App() {
  const [page, setPage] = useState('login');

  function navigate(pageName) {
    setPage(pageName);
  }

  return (
    <>
      {page === 'login' && <LoginPage onGetStarted={() => navigate('home')} onTogglePage={() => navigate('signup')} />}
      {page === 'signup' && <SignUpPage onToggle={() => navigate('login')} />}
      {page === 'home' && <HomePage onNavigate={navigate} onLogout={() => navigate('login')} />}
      {page === 'deepfake' && <DeepfakePage onNavigate={navigate} />}
      {page === 'deepfake-images' && <DeepfakeImages onBack={() => navigate('deepfake')} />}
      {page === 'deepfake-videos' && <DeepfakeVideos onBack={() => navigate('deepfake')} />}
      {page === 'documents' && <DocumentsPage onBack={() => navigate('home')} />}
      {page === 'certificates' && <CertificatesPage onBack={() => navigate('home')} />}
      {page === 'news' && <NewsPage onBack={() => navigate('home')} />}
    </>
  );
}

export default App;
