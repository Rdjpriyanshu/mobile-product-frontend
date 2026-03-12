import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { QRCodeSVG } from 'qrcode.react'
import { Plus, Download, Link as LinkIcon, AlertCircle } from 'lucide-react'

export default function AdminQRCodes() {
  const [qrcodes, setQrcodes] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  
  // New QR Code config
  const [selectedProduct, setSelectedProduct] = useState('')
  const [count, setCount] = useState(1)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const qs = await axios.get('http://10.11.59.242:5000/api/admin/qrcodes')
      const ps = await axios.get('http://10.11.59.242:5000/api/admin/products')
      setQrcodes(qs.data)
      setProducts(ps.data)
      if (ps.data.length > 0) setSelectedProduct(ps.data[0].id)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = async (e) => {
    e.preventDefault()
    if (!selectedProduct) return alert('Please select or create a product first')
    setGenerating(true)
    try {
      await axios.post('http://10.11.59.242:5000/api/admin/qrcodes/generate', {
        productId: parseInt(selectedProduct),
        count: parseInt(count)
      })
      await fetchData()
    } catch (err) {
      alert('Error generating QR codes')
    } finally {
      setGenerating(false)
    }
  }

  const downloadQR = (uuid) => {
    const svg = document.getElementById(`qr-${uuid}`)
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.fillStyle = "white"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL("image/png")
      const downloadLink = document.createElement("a")
      downloadLink.download = `QR-${uuid}.png`
      downloadLink.href = `${pngFile}`
      downloadLink.click()
    }
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)))
  }

  if (loading) return <div className="text-center p-10 animate-pulse text-indigo-500 font-medium">Loading QR Codes...</div>

  return (
    <div className="space-y-8">
      {/* Action Bar */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
          <Plus className="mr-2 text-indigo-500" size={20} /> Generate New QR Codes
        </h3>
        
        {products.length === 0 ? (
          <div className="bg-amber-50 text-amber-800 p-4 rounded-xl flex items-center">
            <AlertCircle className="mr-2" size={20} />
            You need to create a Product first in the database before generating QR codes.
          </div>
        ) : (
          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-600 mb-2">Target Product</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                value={selectedProduct}
                onChange={e => setSelectedProduct(e.target.value)}
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">Quantity</label>
              <input 
                type="number" min="1" max="100"
                className="w-32 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                value={count}
                onChange={e => setCount(e.target.value)}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={generating}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center"
            >
              {generating ? 'Generating...' : 'Generate Codes'}
            </button>
          </form>
        )}
      </div>

      {/* QR Codes Grid */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6">Generated Codes ({qrcodes.length})</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {qrcodes.map((qr) => {
            const scanUrl = `http://10.11.59.242:5173/scan/${qr.uuid}`
            return (
              <div key={qr.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center group hover:shadow-md transition-all">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-4 transition-transform transform group-hover:scale-105">
                  <QRCodeSVG 
                    id={`qr-${qr.uuid}`}
                    value={scanUrl} 
                    size={160} 
                    level="H"
                    includeMargin={true}
                    fgColor="#0f172a"
                  />
                </div>
                
                <p className="font-bold text-slate-800 text-center mb-1">{qr.productName}</p>
                <p className="text-xs text-slate-500 mb-4 font-mono truncate w-full text-center px-4" title={qr.uuid}>{qr.uuid}</p>
                
                <div className="flex space-x-2 w-full mt-auto">
                  <button 
                    onClick={() => downloadQR(qr.uuid)}
                    className="flex-1 flex items-center justify-center space-x-1 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg font-medium transition-colors text-sm"
                  >
                    <Download size={16} /> <span>Download</span>
                  </button>
                  <a 
                    href={scanUrl} target="_blank" rel="noreferrer"
                    className="flex-1 flex items-center justify-center space-x-1 py-2 bg-slate-50 text-slate-700 hover:bg-slate-100 rounded-lg font-medium transition-colors text-sm"
                  >
                    <LinkIcon size={16} /> <span>Test Link</span>
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
