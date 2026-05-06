import React, { useRef, useState, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Check, RefreshCw, ShoppingBag, Info } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface VirtualTryOnProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct: Product | null;
  onSelectProduct: (p: Product) => void;
  products: Product[];
}

export function VirtualTryOn({ isOpen, onClose, selectedProduct, onSelectProduct, products }: VirtualTryOnProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  
  // Simulated glass positioning (in a real app, this would be derived from MediaPipe)
  const [glassPos, setGlassPos] = useState({ x: 50, y: 40, scale: 1, rotate: 0 });

  useEffect(() => {
    if (isOpen && isCameraReady) {
      setIsScanning(true);
      const timer = setTimeout(() => {
        setIsScanning(false);
        setScanComplete(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
    if (!isOpen) {
      setScanComplete(false);
      setIsScanning(false);
    }
  }, [isOpen, isCameraReady]);

  const handleManualAdjust = (e: React.MouseEvent | React.TouchEvent) => {
    // Basic manual adjust for the demo
    console.log('Adjusting...');
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-iwear-beige flex flex-col md:flex-row"
    >
      {/* Header Mobile / Desktop Sidebar */}
      <div className="p-6 md:w-80 bg-white md:bg-transparent border-b md:border-b-0 md:border-r border-iwear-ink/5 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold italic">Virtual Studio</h2>
            <button onClick={onClose} className="md:hidden p-2 text-iwear-ink"><X size={24} /></button>
          </div>
          <p className="text-sm opacity-60 leading-relaxed">
            Our AI analyzes your face shape to suggest the perfect fit. Position yourself in the center.
          </p>
          
          <div className="space-y-4">
             <h3 className="text-[10px] uppercase tracking-widest font-black opacity-30">Choose Frame</h3>
             <div className="grid grid-cols-3 md:grid-cols-2 gap-3">
               {products.map(p => (
                 <button
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className={cn(
                    "relative aspect-square rounded-xl overflow-hidden border-2 transition-all p-2 bg-white",
                    selectedProduct?.id === p.id ? "border-iwear-accent scale-105 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                 >
                   <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                 </button>
               ))}
             </div>
          </div>
        </div>
        
        <div className="hidden md:block pt-8 border-t border-iwear-border mt-auto">
          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest opacity-50 mb-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>AI Face Detection Active</span>
          </div>
          <button 
            onClick={onClose}
            className="w-full py-4 bg-iwear-ink text-white rounded-lg text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black transition-all"
          >
            <X size={16} />
            <span>Close Studio</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 relative bg-iwear-ink overflow-hidden flex items-center justify-center">
        <div className="w-full max-w-lg aspect-[9/16] md:aspect-auto md:h-full relative">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="w-full h-full object-cover grayscale-[30%] opacity-80"
            onUserMedia={() => setIsCameraReady(true)}
            onUserMediaError={(err) => console.error(err)}
            screenshotQuality={0.92}
            videoConstraints={{ facingMode: "user" }}
            mirrored={true}
            imageSmoothing={true}
            disablePictureInPicture={true}
            forceScreenshotSourceSize={false}
          />
          
          {/* AI Scan Overlay */}
          <AnimatePresence>
            {isScanning && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 pointer-events-none"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                   <motion.div 
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className="w-64 h-64 border-2 border-iwear-accent/50 rounded-[3rem] relative shadow-[0_0_30px_rgba(176,93,61,0.2)]"
                   >
                      <motion.div 
                        initial={{ top: '0%' }}
                        animate={{ top: '100%' }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-x-0 h-px bg-iwear-accent shadow-[0_0_15px_#b05d3d]"
                      />
                   </motion.div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-36 text-white text-center">
                   <p className="text-[10px] uppercase tracking-[0.4em] font-black animate-pulse text-iwear-accent">Mapping Facial Landmarks...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result Overlay (Glass) */}
          <AnimatePresence>
            {scanComplete && selectedProduct && (
              <motion.div 
                initial={{ scale: 1.5, opacity: 0, y: -50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 15 }}
                className="absolute z-30 pointer-events-none transition-all duration-300"
                style={{ 
                  left: `${glassPos.x}%`, 
                  top: `${glassPos.y}%`, 
                  transform: `translate(-50%, -50%) scale(${glassPos.scale}) rotate(${glassPos.rotate}deg)`,
                  width: '60%' // Adjust based on simulated face size
                }}
              >
                 <img 
                  src={selectedProduct.tryOnImage} 
                  alt="Try-on" 
                  className="w-full h-auto drop-shadow-[0_10px_10px_rgba(0,0,0,0.3)] filter contrast-125"
                  style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                 />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls UI */}
          <div className="absolute inset-x-0 bottom-12 z-40 px-6 space-y-6">
             <div className="flex justify-center items-center gap-6">
                <button className="p-4 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20 hover:bg-white/20 transition-all">
                  <RefreshCw size={24} />
                </button>
                <button className="w-20 h-20 bg-iwear-accent rounded-full flex items-center justify-center text-white shadow-2xl scale-110 active:scale-95 transition-all">
                   <Camera size={40} />
                </button>
                <button className="p-4 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20 hover:bg-white/20 transition-all">
                  <ShoppingBag size={24} />
                </button>
             </div>
             
             {selectedProduct && (
               <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="p-6 bg-white rounded-2xl flex justify-between items-center shadow-2xl border border-iwear-border"
               >
                  <div>
                    <p className="text-[9px] uppercase font-black opacity-30">Selection</p>
                    <h4 className="font-serif text-2xl italic leading-tight">{selectedProduct.name}</h4>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="font-bold text-sm tracking-tighter">Rs. {selectedProduct.price.toLocaleString()}</p>
                    <button className="px-8 py-3 bg-iwear-ink text-white rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition-colors">
                       <Check size={14} />
                       Add to Bag
                    </button>
                  </div>
               </motion.div>
             )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
