import toast from 'react-hot-toast';

export class AppError extends Error {
  constructor(message, code = 'UNKNOWN_ERROR', statusCode = 500) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export const handleError = (error, showToast = true) => {
  console.error('Error:', error);
  
  let message = 'An unexpected error occurred';
  
  if (error instanceof AppError) {
    message = error.message;
  } else if (error.response) {
    message = error.response.data?.message || 'Server error occurred';
  } else if (error.message) {
    message = error.message;
  }
  
  if (showToast) {
    toast.error(message);
  }
  
  return { error: message, code: error.code };
};

export const withErrorHandling = (fn) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      return handleError(error);
    }
  };
};
