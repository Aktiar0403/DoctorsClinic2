import DoctorCertificateGallery from '../../../components/DoctorCertificateGallery'
export default function DoctorPublicProfile({ params }) {
  const { doctorId } = params
  const doctor = { id: doctorId, name: 'Dr. Example', specialization: 'Nephrology', profile_image: '/default-avatar.png', ima_license: 'IMA-12345', experience_years: 10, fellowship: 'Fellowship', honors: 'Best Doc', achievements: 'Published' }
  const certificates = [{id:'1', file_url:'/placeholder-cert.png', description:'MBBS'}]
  return (<div className="max-w-4xl mx-auto"><div className="flex gap-6 items-center"><img src={doctor.profile_image} alt={doctor.name} className="w-36 h-36 rounded-full border" /><div><h1 className="text-2xl font-bold">{doctor.name}</h1><p className="text-gray-600">{doctor.specialization}</p></div></div><section className="mt-6 bg-white p-4 rounded shadow"><h3 className="font-semibold">Fellowship & Achievements</h3><p className="mt-2">{doctor.fellowship}</p></section><DoctorCertificateGallery certificates={certificates} /></div>)
}
