import React, { useState } from 'react';
import BriefCard from '../components/BriefCard';
import GeneratorButton from '../components/GeneratorButton';
import { generateBrief } from '../services/api';

const BRIEF_TYPES = [
  { value: 'MARKETING', label: 'Marketing' },
  { value: 'CREATIF', label: 'Créatif' },
  { value: 'PRODUIT', label: 'Produit' }
];

export default function BriefGenerator() {
  const [formData, setFormData] = useState({
    company: '',
    type: '',
    secteur: '',
    ton: 'professionnel'
  });

  const [result, setResult] = useState({
    brief: null,
    loading: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult({ loading: true, brief: null, error: null });

    try {
      const brief = await generateBrief(formData);
      setResult({
        brief,
        loading: false,
        error: null
      });
    } catch (error) {
      console.error('Erreur:', error);
      setResult({
        brief: {
          ...formData,
          company_name: formData.company || 'Client',
          project_type: formData.type,
          content: `Erreur: ${error.message}\n\n` +
                  `Veuillez réessayer ou vérifier la connexion au serveur.`,
          generated_at: new Date().toLocaleString('fr-FR')
        },
        loading: false,
        error: error.message
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Générateur de Brief Professionnel
          </h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom de l'entreprise
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="Ex: Ma Société"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type de brief*
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">-- Sélectionnez --</option>
                  {BRIEF_TYPES.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Secteur d'activité*
              </label>
              <input
                type="text"
                name="secteur"
                value={formData.secteur}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Ex: Technologie, Mode, Santé..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ton souhaité*
              </label>
              <input
                type="text"
                name="ton"
                value={formData.ton}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Ex: Professionnel, Créatif, Audacieux..."
                required
              />
            </div>

            <GeneratorButton 
              loading={result.loading} 
              disabled={!formData.type || !formData.secteur || !formData.ton}
            />
          </form>

          {result.error && (
            <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r">
              {result.error}
            </div>
          )}
        </div>

        {result.brief && (
          <div className="border-t border-gray-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Résultat {result.error && '(Erreur)'}
            </h2>
            <BriefCard
              brief={result.brief}
              isSimulated={!!result.error}
            />
          </div>
        )}
      </div>
    </div>
  );
}