'use client'
import React, { useState } from 'react'

export default function Page() {
  const [nama, setNama] = useState('')
  const [kategori, setKategori] = useState('')
  const [harga, setHarga] = useState('')
  const [diskon, setDiskon] = useState('')
  const [hasil, setHasil] = useState(null)

  const handleHitung = () => {
    if (!harga || !diskon) return
    const hargaNum = parseFloat(harga)
    const diskonNum = parseFloat(diskon)
    const nilaiDiskon = (hargaNum * diskonNum) / 100
    const total = hargaNum - nilaiDiskon
    setHasil({
      nama: nama || '-',
      kategori: kategori || '-',
      harga: hargaNum.toFixed(2),
      diskon: nilaiDiskon.toFixed(2),
      total: total.toFixed(2),
    })
  }

  const handleBersih = () => {
    setNama('')
    setKategori('')
    setHarga('')
    setDiskon('')
    setHasil(null)
  }

  return (
    <div className="bg-gradient-to-b from-blue-300 to-blue-500 min-h-screen w-full flex flex-col items-center py-10">

      <div className="flex flex-wrap justify-center gap-5">

        {/* FORM INPUT */}
        <div className="bg-white h-150 w-[400px] rounded-2xl shadow-lg shadow-blue-900 ">
          <div className='bg-blue-900 h-20 w-[400px] rounded-t-2xl'>
            <h1 className="text-white font-semibold text-2xl text-center pt-5">Aplikasi Perhitungan Diskon</h1>
          </div>

          <div className='p-3'>
            
          </div>

          <label className="text-blue-900 font-semibold block mt-3 ml-5">Masukkan nama barang</label>
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="border-2 border-blue-900 h-10 w-80 mt-1 ml-5 rounded-md px-3 text-black"
            placeholder="contoh: Susu Dancow"
          />

          <label className="text-blue-900 font-semibold block mt-3 ml-5">Masukkan kategori barang</label>
          <input
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="border-2 border-blue-900 h-10 w-80 mt-1 ml-5 rounded-md px-3 text-black"
            placeholder="contoh: Minuman"
          />

          <label className="text-blue-900 font-semibold block mt-3 ml-5">Masukkan harga barang</label>
          <input
            type="number"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="border-2 border-blue-900 h-10 w-80 mt-1 ml-5 rounded-md px-3 text-black"
            placeholder="contoh: 6000"
          />

          <label className="text-blue-900 font-semibold block mt-3 ml-5">Masukkan diskon barang (%)</label>
          <input
            type="number"
            value={diskon}
            onChange={(e) => setDiskon(e.target.value)}
            className="border-2 border-blue-900 h-10 w-80 mt-1 ml-5 rounded-md px-3 text-black"
            placeholder="contoh: 10"
          />

          <button
            onClick={handleHitung}
            className="bg-blue-500 h-12 w-80 ml-5 rounded-2xl hover:bg-green-500 hover:shadow-md mt-10 transition hover:scale-105 text-white font-semibold"
          >
            Hitung
          </button>

          <button
            onClick={handleBersih}
            className="bg-blue-400 h-12 w-80 ml-5 rounded-2xl hover:bg-red-600 hover:shadow-md mt-3 transition hover:scale-105 text-white font-semibold"
          >
            Bersih
          </button>
        </div>

        {/* HASIL PERHITUNGAN */}
        <div className="bg-white h-auto w-[400px] rounded-2xl shadow-lg shadow-blue-900 mt-5">
          <div className="bg-blue-900 h-20 w-full rounded-t-2xl -mt-5 mb-5 flex items-center justify-center">
            <h1 className="text-white font-semibold text-2xl text-center">
              Hasil Perhitungan Diskon
            </h1>
          </div>

          {hasil ? (
            <div>
              <p className="text-blue-900 font-semibold ml-5 mt-3">
                Nama Barang: <span className="font-normal">{hasil.nama}</span>
              </p>
              <p className="text-blue-900 font-semibold mt-3 ml-5">
                Kategori Barang: <span className="font-normal">{hasil.kategori}</span>
              </p>
              <p className="text-blue-900 font-semibold mt-3 ml-5">
                Harga Barang: <span className="font-normal">{hasil.harga}</span>
              </p>
              <p className="text-blue-900 font-semibold mt-3 ml-5">
                Nilai Diskon: <span className="font-normal">{hasil.diskon}</span>
              </p>
              <p className="text-blue-900 font-semibold mt-3 ml-5">
                Total Harga: <span className="font-normal">{hasil.total}</span>
              </p>
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-10">
              Belum ada hasil perhitungan.
            </div>
          )}

          <button
            onClick={handleBersih}
            className="bg-blue-400 h-12 w-80 ml-10 rounded-2xl hover:bg-amber-400 hover:shadow-md mt-10 transition hover:scale-105 text-white font-semibold"
          >
            Kembali / Reset
          </button>
        </div>

      </div>
      
    </div>
  )
}
