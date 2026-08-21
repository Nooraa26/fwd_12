import { useState, useEffect } from 'react'
import { useFetch } from '../hooks/useFetch'


// import { FAKESTORE_URL } from '../api/config'

const DUMMYJSON_URL = 'https://dummyjson.com';

function StudentList() {
   const { data, loading, error } = useFetch(`${DUMMYJSON_URL}/users`)

   console.log(data)

   const [localStudents, setLocalStudents] = useState([])
   const [isLoaded, setIsLoaded] = useState(false)
   const [showForm, setShowForm] = useState(false)
   const [form, setForm] = useState({
      firstName: '',
      lastName: '',
      age: '',
      email: '',
   })

   useEffect(() => {
      if (data?.users) {
         setLocalStudents(data.users)
      }
   }, [data])

   if (loading) return <p className="text-center text-gray-500">Memuat Siswa...</p>

   if (error) return <p className="text-center text-red-500">Gagal: {error}</p>

   return (
      <>

      <button onClick={() => setShowForm(!showForm)} className="bg-blue-500 text-white px-4 py-2 rounded mb-4">
         {showForm ? 'Batal' : 'Tambah Siswa'}
      </button>
      {showForm && (
         <div>
            <input
            type="text"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            placeholder="Nama Depan"
          />
          <input
            type="text"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            placeholder="Nama Belakang"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
          />
          <button onClick={() => createStudent(form)}>Simpan</button> 
         </div>
      )}




         {localStudents.length > 0 ? (
            <ul>
               {localStudents.map((s) => (
                  <li key={s.id}>
                     {s.firstName} {s.lastName}
                  </li>
               ))}
            </ul>
         ) : (
            <p className="text-center text-gray-500">
               Belum ada siswa
            </p>
         )}
      </>
   )
}

export default StudentList