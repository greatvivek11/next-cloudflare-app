'use client'; // Error components must be Client Components

import { useEffect } from 'react';

// biome-ignore lint/suspicious/noShadowRestrictedNames: <explanation>
const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="h-full flex flex-col items-center p-4">
      <h2 className="text-2xl  text-red-500">Something went wrong!</h2>
      <button
        type="button"
        className="hover:underline bg-black text-white p-2 rounded-xl m-2"
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </button>
    </div>
  );
};
export default Error;
