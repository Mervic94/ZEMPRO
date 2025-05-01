
// Common utility functions for dashboards

/**
 * Format date to locale string
 */
export const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString('fr-FR', options);
};

/**
 * Helper for showing toast notifications
 */
export const showToast = (title: string, description: string, variant?: "default" | "destructive") => {
  return {
    title,
    description,
    variant: variant || "default",
  };
};

/**
 * ZEMPRO brand colors
 */
export const brandColors = {
  green: '#009035',   // Vert du logo (remplace le bleu)
  gold: '#FFD700',    // Jaune d'or du logo (remplace l'orange)
  red: '#E6323F'      // Rouge du logo
};
