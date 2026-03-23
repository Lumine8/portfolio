export default function Badge({ children }) {
  return (
    <span className='px-3 py-1 bg-zinc-800 text-gray-300 text-sm rounded-full'>
      {children}
    </span>
  );
}
