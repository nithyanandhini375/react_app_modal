"use client";

export default function Error({ 
    error, 
    reset, //refresh the page to go to the previous page
}: { error: Error; reset: () => void }) {
  return (
    <div className="p-4 max-w-md mx-auto flex flex-col gap-4 p-4">
      <h2 className="text-red-500">An error occurred:</h2>
      <p>{error.message}</p>
      <button className="btn btn-primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}