import React from 'react'


function Footer() {
  return (
   <div className='bg-black text-white min-h w-screen'>
   
<footer className='w-full bg-[#050505] text-slate-400 py-20 px-6'>
  <div className='max-w-7xl mx-auto'>
    
   
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 pb-16 border-b border-white/5 items-center'>
      <div>
        <h2 className='text-3xl font-bold text-white tracking-tight'>E- <span className='text-amber-500'>commerce</span></h2>
        <p className='mt-2 text-slate-500'>Get exclusive access to new fragrance drops and olfactory insights.</p>
      </div>
      <div className='flex gap-2'>
        <input 
          type="email" 
          placeholder="Enter your email" 
          className='bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-amber-500/50 transition-all text-white'
        />
        <button className='bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-amber-500 hover:text-white transition-all'>
          Join
        </button>
      </div>
    </div>

    <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-12 py-16'>
      
      <div className='col-span-2 md:col-span-1 space-y-6'>
        <h2 className='text-white text-xl md:text-2xl font-black tracking-tighter italic'>E-commerce<span className='text-amber-500'>.</span></h2>
        <div className='flex gap-3'>
          {['IG', 'FB', 'X'].map((social) => (
            <div key={social} className='group relative w-10 h-10'>
               <div className='absolute inset-0 bg-amber-500 rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity'></div>
               <div className='relative flex items-center justify-center w-full h-full bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-white group-hover:border-amber-500/50 transition-all cursor-pointer'>
                 {social}
               </div>
            </div>
          ))}
        </div>
      </div>

      <div className='space-y-6'>
        <h3 className='text-white text-[11px] font-black tracking-[0.2em] uppercase opacity-50'>Boutique</h3>
        <nav className='flex flex-col space-y-4'>
          {['Home','Products', 'All Products', 'Categry','All Categry','Brand','All Brand','Order ','All Order'].map((item) => (
            <a key={item} href="#" className='group flex items-center gap-2 hover:text-white transition-all duration-300 w-fit text-sm'>
             
              <span className='w-0 h-[1px] bg-amber-500 group-hover:w-4 transition-all duration-300'></span>
              {item}
            </a>
          ))}
        </nav>
      </div>

      <div className='space-y-6'>
        <h3 className='text-white text-[11px] font-black tracking-[0.2em] uppercase opacity-50'>Concierge</h3>
        <nav className='flex flex-col space-y-4 text-sm'>
          <a href="#" className='hover:text-white transition-all'>(800) 674-8302</a>
          <a href="#" className='hover:text-white transition-all'>Shipping Policy</a>
          <a href="#" className='hover:text-white transition-all'>Return Center</a>
        </nav>
      </div>

      <div className='space-y-6'>
        <h3 className='text-white text-[11px] font-black tracking-[0.2em] uppercase opacity-50'>Boutique Status</h3>
        <div className='flex items-center gap-2 text-sm'>
          <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span>
          <p className='text-slate-300'>Open for Orders</p>
        </div>
        <p className='text-[12px] leading-relaxed italic opacity-60'>"Where tradition meets timeless elegance."</p>
      </div>
    </div>

    <div className='pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6'>
      <p className='text-[10px] tracking-widest text-slate-600 uppercase font-medium'>
        © 2026 E-commerce. All rights reserved.
      </p>
      <div className='flex gap-8'>
        <a href="#" className='text-[10px] tracking-widest hover:text-amber-500 transition-colors uppercase'>Privacy</a>
        <a href="#" className='text-[10px] tracking-widest hover:text-amber-500 transition-colors uppercase'>Terms</a>
      </div>
    </div>
  </div>
</footer>

</div>
  )
}

export default Footer