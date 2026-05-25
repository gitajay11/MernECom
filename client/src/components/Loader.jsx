export default function Loader({ small = false }) {
  const size = small ? 'h-5 w-5' : 'h-10 w-10';
  return (
    <div className="flex w-full items-center justify-center py-6">
      <div
        className={`${size} animate-spin rounded-full border-2 border-brand-200 border-t-brand-600`}
      />
    </div>
  );
}
