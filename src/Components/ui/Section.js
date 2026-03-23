export default function Section({ title, children }) {
  return (
    <section className='mt-24'>
      <h2 className='text-2xl font-semibold mb-6'>{title}</h2>
      {children}
    </section>
  );
}
