import React from 'react';
import { ClipboardDocumentIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { exportToPdf } from '../services/api'; 

export default function BriefCard({ brief, isSimulated }) { 
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `BRIEF - ${brief.company_name || brief.client}\n` +
        `Date: ${brief.generated_at}\n\n` +
        `Type: ${brief.project_type}\n` +
        `Secteur: ${brief.secteur || brief.industry}\n` +
        `Ton: ${brief.tone || brief.ton}\n` +
        `Public: ${brief.target_audience || brief.audience}\n\n` +
        `Message clé:\n${brief.main_message || brief.message}\n\n` +
        `Objectif:\n${brief.goal}\n\n` +
        `Contenu:\n${brief.content || brief.deliverables}`
      );
      alert('Brief copié dans le presse-papier!');
    } catch (err) {
      console.error('Échec de la copie:', err);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      const pdfBlob = await exportToPdf(brief);
      const url = window.URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `brief_${(brief.company_name || brief.client).replace(/\s+/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erreur PDF:', error);
      alert('Échec de l\'export PDF');
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden border ${
      isSimulated ? 'border-orange-300' : 'border-blue-100'
    }`}>
      <div className={`px-6 py-4 ${
        isSimulated ? 'bg-orange-500' : 'bg-gradient-to-r from-blue-600 to-blue-800'
      }`}>
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">
            BRIEF {brief.project_type?.toUpperCase() || 'CREATIF'} {isSimulated && '(SIMULÉ)'}
          </h3>
          <span className="text-white/90 text-sm">
            {brief.generated_at}
          </span>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold">Client</h4>
            <p>{brief.company_name || brief.client}</p>
          </div>
          <div>
            <h4 className="font-semibold">Type</h4>
            <p>{brief.project_type}</p>
          </div>
          <div>
            <h4 className="font-semibold">Objectif</h4>
            <p>{brief.goal}</p>
          </div>
          <div>
            <h4 className="font-semibold">Public cible</h4>
            <p>{brief.target_audience || brief.audience}</p>
          </div>
        </div>

        <div className="prose max-w-none">
          <h4 className="font-semibold">Message principal</h4>
          <p>{brief.main_message || brief.message}</p>
          
          <h4 className="font-semibold mt-4">Contenu</h4>
          {brief.content?.split('\n\n').map((paragraph, i) => (
            <p key={i} className="mb-4">
              {paragraph.split('\n').map((line, j) => (
                <React.Fragment key={j}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-800"
          >
            <ClipboardDocumentIcon className="h-5 w-5" />
            Copier
          </button>
          <button
            onClick={handleDownloadPdf}
            className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors text-blue-800"
          >
            <ArrowDownTrayIcon className="h-5 w-5" />
            Exporter PDF
          </button>
        </div>

        {isSimulated && (
          <div className="mt-4 p-3 bg-orange-50 border-l-4 border-orange-400 text-orange-800 rounded-r">
            <p className="font-medium">Note :</p>
            <p>Ce brief a été généré en mode simulation. Vérifiez la connexion au serveur.</p>
          </div>
        )}
      </div>
    </div>
  );
}