import React from 'react';
import BriefGenerator from './pages/BriefGenerator';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="p-6 bg-white shadow-md text-center">
        <h1 className="text-3xl font-bold">Générateur de Briefs Professionnels</h1>
        <p className="text-sm text-gray-500">Powered by FastAPI & React</p>
      </header>

      <main className="max-w-6xl mx-auto py-8 px-4">
        <BriefGenerator />
      </main>

      <footer className="text-center py-6 text-sm text-gray-500 border-t border-gray-200 mt-8">
        &copy; {new Date().getFullYear()} Brief Generator - Tous droits réservés
      </footer>
    </div>
  );
}