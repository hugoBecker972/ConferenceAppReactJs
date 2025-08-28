/**
 * Fonction utilitaire pour réessayer une opération avec un délai
 */
export const retry = async <T>(
  fn: () => Promise<T>,
  maxAttempts: number = 10,
  delay: number = 2000,
  onRetry?: (attempt: number, error: any) => void
): Promise<T> => {
  let lastError: any;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await fn();
      return result;
    } catch (error) {
      lastError = error;
      
      if (onRetry) {
        onRetry(attempt, error);
      }
      
      // Si c'est la dernière tentative, on lance l'erreur
      if (attempt === maxAttempts) {
        throw lastError;
      }
      
      // Attendre avant la prochaine tentative
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
};

/**
 * Vérifie si une réponse API contient une erreur
 */
export const isApiError = (data: any): boolean => {
  return data && (
    (data.message && data.message.includes('error')) ||
    (data.err && data.err.codeName === 'Unauthorized') ||
    data.error
  );
};
