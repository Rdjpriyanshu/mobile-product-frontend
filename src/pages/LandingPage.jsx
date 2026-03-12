import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { CheckCircle, Play, ChevronRight, Shield, Battery, Camera, Cpu } from 'lucide-react'

export default function LandingPage() {
  const { uuid } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const fetchProductAndTrack = async () => {
      try {
        const res = await axios.get(`http://10.11.59.242:5000/api/scan/${uuid}`)
        setProduct(res.data.product)
      } catch (err) {
        setError('Invalid QR Code or Product Not Found')
      }
    }
    fetchProductAndTrack()
  }, [uuid])

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
          <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Request Failed</h1>
          <p className="text-slate-400">{error}</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
        <div className="flex space-x-2">
           <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce"></div>
           <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
           <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
        <p className="mt-4 text-slate-400 font-medium tracking-widest uppercase text-sm">Authenticating Device...</p>
      </div>
    )
  }

  // Parse JSON fields safely
  const features = product.features ? JSON.parse(product.features) : []
  const specs = product.specs ? JSON.parse(product.specs) : {}

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[120px] opacity-70"></div>
          <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            <span className="text-sm font-medium text-slate-300">Verified Authentic Device</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-300">
            {product.name}
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
            {product.description || 'Experience the future of mobile engineering with unprecedented power, stunning design, and intelligent features.'}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-slate-200 transition-all flex items-center justify-center space-x-2 group">
              <span>View Offers</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            {product.videoUrl && (
              <a href={product.videoUrl} target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all backdrop-blur-md border border-white/10 flex items-center justify-center space-x-2">
                <Play size={20} className="text-indigo-400" />
                <span>Watch Film</span>
              </a>
            )}
          </div>
        </div>

        {product.imageUrl && (
          <div className="relative z-10 mt-20 w-full max-w-5xl mx-auto perspective-1000">
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/20">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>
        )}
      </section>

      {/* Feature Grids */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Designed for brilliance.</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Every detail has been meticulously engineered to push the boundaries of what a smartphone can do.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <FeatureCard icon={<Camera size={32} />} title="Pro Camera System" desc="Capture cinematic footage in 4K HDR. Next-generation low light sensors." />
           <FeatureCard icon={<Cpu size={32} />} title="Lightning Fast AI Processor" desc="Handle complex tasks instantly with our custom neural engine architecture." />
           <FeatureCard icon={<Battery size={32} />} title="All-Day Battery Life" desc="Intelligent power management gives you up to 30 hours of continuous usage." />
        </div>
      </section>

      {/* Specifications */}
      <section className="py-24 px-6 bg-slate-900 border-t border-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Technical Specifications</h2>
          <div className="bg-black/50 border border-slate-800 rounded-3xl p-8 md:p-12 overflow-hidden relative">
            
            <div className="divide-y divide-slate-800/50">
              {Object.keys(specs).length > 0 ? (
                Object.entries(specs).map(([key, value]) => (
                  <div key={key} className="py-5 flex flex-col md:flex-row md:items-center justify-between group">
                    <span className="text-slate-400 font-medium capitalize mb-2 md:mb-0 w-1/3 group-hover:text-indigo-400 transition-colors">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="text-slate-200 font-medium md:flex-1 md:text-right">{value}</span>
                  </div>
                ))
              ) : (
                <div className="text-center text-slate-500 py-10">Detailed specifications available soon.</div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-32 px-6 text-center border-t border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-900/10"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to upgrade?</h2>
          <p className="text-slate-400 mb-10 text-lg">Secure yours today and experience the difference.</p>
          <button className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-full transition-all text-lg shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center justify-center space-x-2 mx-auto">
            <span>Buy Now</span>
          </button>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl hover:bg-slate-800/50 transition-colors group cursor-default">
      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm md:text-base">{desc}</p>
    </div>
  )
}
