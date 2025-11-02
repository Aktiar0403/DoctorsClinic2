export default function DoctorCertificateGallery({ certificates = [] }) {
  return (
    <section className="mt-6 bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">Certificates & Honors</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {certificates.map(c => (
          <div key={c.id} className="border rounded p-2">
            <img src={c.file_url} alt={c.description} className="w-full h-32 object-cover" />
            <div className="text-sm mt-2">{c.description}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
