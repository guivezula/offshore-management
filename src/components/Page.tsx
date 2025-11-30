
type PageProps = {
  title: string;
  actionLabel?: string;
  onActionClick?: () => void;
  children: React.ReactNode;
};

export default function Page({ title, actionLabel, onActionClick, children }: PageProps) {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{title}</h1>

        {actionLabel && onActionClick && (
          <button
            onClick={onActionClick}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            {actionLabel}
          </button>
        )}
      </div>

      <div>
        {children}
      </div>
    </div>
  );
}
