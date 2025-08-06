import React, { useState } from 'react';
import GeneratorButton from '../components/GeneratorButton';
import BriefCard from '../components/BriefCard';
import { generateBrief } from '../services/api';

export default function Home() {
  const [brief, setBrief] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    secteur: '',
    ton: '',
    objectif: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateBrief(formData);
      setBrief(res);
    } catch (error) {
      console.error("Erreur lors de la génération du brief", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Générateur de Briefs avec IA</h1>
      
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md mb-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">Créez votre brief</h2>
          <p className="text-gray-600 mb-4">Remplissez les champs ci-dessous pour générer un brief personnalisé.</p>
          {/* Formulaire de création de brief */}
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Secteur</label>
              <input
                type="text"
                name="secteur"
                className="w-full p-2 border rounded"
                value={formData.secteur}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Ton</label>
              <input
                type="text"
                name="ton"
                className="w-full p-2 border rounded"
                value={formData.ton}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Objectif</label>
              <input
                type="text"
                name="objectif"
                className="w-full p-2 border rounded"
                value={formData.objectif}
                onChange={handleChange}
              />
            </div>
          </form>

          <div>
            <label className="block text-gray-700 mb-1">Type de brief</label>
            <select
              name="type"
              className="w-full p-2 border rounded"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="">-- Sélectionnez --</option>
              <option value="créatif">Créatif</option>
              <option value="marketing">Marketing</option>
              <option value="produit">Produit</option>
            </select>
          </div>
        
          <GeneratorButton 
            onClick={handleGenerate} 
            loading={loading} 
            disabled={!formData.type || !formData.secteur || !formData.ton || !formData.objectif}
          />
        </div>
      </div>

      {brief && <div className="mt-8 w-full max-w-2xl"><BriefCard brief={brief} /></div>}
    </div>
  );
}