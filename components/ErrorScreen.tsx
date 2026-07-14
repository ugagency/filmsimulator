type ErrorScreenProps = {
  message: string | null;
  onRetry: () => void;
};

export default function ErrorScreen({ message, onRetry }: ErrorScreenProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        </svg>
      </div>
      <div>
        <p className="text-base font-semibold text-primary-900">
          Não foi possível gerar a simulação
        </p>
        <p className="mt-1 text-sm text-primary-500">
          {message ?? "Tente novamente em instantes."}
        </p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white"
      >
        Tentar novamente
      </button>
    </div>
  );
}
