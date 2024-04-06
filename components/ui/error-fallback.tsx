import type { ErrorInfo } from 'react';

export const ErrorFallback = (message: string) => {
  return (
    <>
      <p className="text-red-500">{message} Try reloading.</p>
    </>
  );
};

export const logError = (error: Error, info: ErrorInfo) => {
  console.error(error, info);
};
