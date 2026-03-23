export default function Card({ children }) {
  return (
    <div
      className='bg-zinc-900 border border-gray-800 rounded-2xl p-6 
                    hover:border-gray-600 
                    hover:shadow-[0_0_25px_rgba(34,211,238,0.1)] 
                    transition'
    >
      {children}
    </div>
  );
}
