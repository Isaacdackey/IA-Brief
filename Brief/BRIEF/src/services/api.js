const API_BASE_URL = 'http://127.0.0.1:8000';

export const generateBrief = async (briefData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/brief/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: briefData.type,
        secteur: briefData.secteur,
        ton: briefData.ton
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Erreur lors de la génération du brief');
    }

    const data = await response.json();
    return {
      ...data,
      company_name: briefData.company || 'Client',
      generated_at: new Date().toLocaleString('fr-FR'),
      content: data.content || `${data.project_name}\n\n${data.main_message}`
    };

  } catch (error) {
    console.error('Erreur API:', error);
    throw error;
  }
};

export const exportToPdf = async (briefData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/brief/export-pdf`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(briefData),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de l\'export PDF');
    }

    return await response.blob();
  } catch (error) {
    console.error('Erreur PDF:', error);
    throw error;
  }
};