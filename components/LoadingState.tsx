// components/LoadingState.tsx
export default function LoadingState({ message = "Loading Asset..." }: { message?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD]">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner Brutalist */}
        <div className="w-12 h-12 border-4 border-black border-t-[#FF3131] animate-spin shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
        
        {/* Text dengan gaya yang sama */}
        <p className="font-black uppercase tracking-[0.2em] text-sm text-black italic">
          {message}
        </p>
      </div>
    </div>
  );
}