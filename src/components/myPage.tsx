'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'motion/react';
import { Home, Star, Heart, Zap, Settings, PenTool } from 'lucide-react';

// --- CONFIG ---
const tabs = [
  { id: 1, label: 'Home', icon: Home },
  { id: 2, label: 'Likes', icon: Heart },
  { id: 3, label: 'Saved', icon: Star },
  { id: 4, label: 'Sign & Stamp', icon: PenTool }, // The big button example
];

// --- ANIMATIONS ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const stackCardVariant: Variants = {
  hidden: { opacity: 0, y: 200, scale: 0.5 },
  visible: (i: number) => ({
    opacity: 1,
    y: i * -20,
    scale: 1 - i * 0.1,
    zIndex: 3 - i,
    transition: { delay: 0.1 + i * 0.15, type: 'spring', stiffness: 120 },
  }),
};

export default function HybridLayoutPage() {
  return (
    <div className="h-screen w-full font-sans overflow-hidden bg-gray-50">
      {/* ===========================================
          1. MOBILE VIEW ONLY (< 1024px)
          Big Bottom Panel + Sync Scroll
      =========================================== */}
      <div className="lg:hidden h-[100dvh] w-full relative flex flex-col">
        <MobileBigPanelView />
      </div>

      {/* ===========================================
          2. DESKTOP VIEW ONLY (> 1024px)
          Restored to the classic Bottom Tabs layout
      =========================================== */}
      <div className="hidden lg:flex h-screen w-full flex-col items-center justify-center">
        <DesktopClassicView />
      </div>
    </div>
  );
}

// ==========================================
// MOBILE COMPONENT (The "Sign & Stamp" Look)
// ==========================================
function MobileBigPanelView() {
  const [activeIdx, setActiveIdx] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  // Sync Logic: When activeIdx changes, scroll both containers to match
  useEffect(() => {
    isScrolling.current = true;
    const width = window.innerWidth;

    if (topRef.current) {
      topRef.current.scrollTo({ left: width * activeIdx, behavior: 'smooth' });
    }
    if (bottomRef.current) {
      bottomRef.current.scrollTo({
        left: width * activeIdx,
        behavior: 'smooth',
      });
    }

    const t = setTimeout(() => {
      isScrolling.current = false;
    }, 500);
    return () => clearTimeout(t);
  }, [activeIdx]);

  // Handle Swipe
  // eslint-disable-next-line
  const handleScroll = (e: any) => {
    if (isScrolling.current) return;
    const width = window.innerWidth;
    // eslint-disable-next-line
    const index = Math.round(e.target.scrollLeft / width);
    if (index !== activeIdx) setActiveIdx(index);
  };

  return (
    <>
      {/* TOP CONTENT (75% Height) */}
      <div
        ref={topRef}
        onScroll={handleScroll}
        className="h-[75%] w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar bg-gray-100"
      >
        {tabs.map((tab) => (
          <section
            key={tab.id}
            className="min-w-[100vw] h-full snap-center flex flex-col items-center justify-center p-6"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="w-full max-w-sm"
            >
              <TabContent tabId={tab.id} mode="mobile" />
            </motion.div>
          </section>
        ))}
      </div>

      {/* BOTTOM ACTION PANEL (25% Height) - The "Button" */}
      <div className="h-[25%] bg-white rounded-t-[2.5rem] shadow-[0_-8px_30px_rgba(0,0,0,0.12)] relative z-50">
        {/* Scrollable Buttons Container */}
        <div
          ref={bottomRef}
          onScroll={handleScroll}
          className="h-full w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
        >
          {tabs.map((tab, i) => {
            const isActive = activeIdx === i;
            return (
              <div
                key={tab.id}
                className="min-w-full h-full snap-center flex flex-col items-center justify-center"
              >
                {/* BIG BUTTON ANIMATION */}
                <motion.div
                  animate={{
                    scale: isActive ? 1 : 0.8,
                    opacity: isActive ? 1 : 0.4,
                  }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="flex flex-col items-center gap-3"
                >
                  {/* Outer Ring */}
                  <div
                    className={`p-1 rounded-full border-2 ${isActive ? 'border-blue-500' : 'border-transparent'}`}
                  >
                    {/* Inner Circle Button */}
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${isActive ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-400'}`}
                    >
                      <tab.icon size={32} strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Large Text */}
                  <span
                    className={`text-2xl font-bold tracking-tight ${isActive ? 'text-gray-900' : 'text-gray-300'}`}
                  >
                    {tab.label}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Scroll Dots */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {tabs.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${activeIdx === i ? 'w-6 bg-blue-500' : 'w-1.5 bg-gray-200'}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}

// ==========================================
// DESKTOP COMPONENT (Restored Standard View)
// ==========================================
function DesktopClassicView() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <>
      <main className="flex-1 w-full max-w-2xl flex flex-col items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {/* <>
            
            <TabContent tabId={activeTab} mode="desktop" />
          </> */}

          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.1 },
              },
              exit: { opacity: 0, y: -20 },
            }}
            className="w-full p-12 relative overflow-hidden"
          >
            <TabContent tabId={activeTab} mode="desktop" />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Standard Bottom Tabs for Desktop */}
      <nav className="mb-10 bg-white px-10 py-5 rounded-full shadow-xl flex gap-12 border border-gray-200">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center group outline-none"
            >
              <motion.div
                animate={isActive ? { scale: 1.2, y: -4 } : { scale: 1, y: 0 }}
                className={`p-3 rounded-full transition-colors ${isActive ? 'bg-black text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}`}
              >
                <tab.icon size={24} />
              </motion.div>
              <span
                className={`text-sm font-medium mt-2 ${isActive ? 'text-gray-900' : 'text-gray-400'}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}

// ==========================================
// SHARED CONTENT LOGIC
// ==========================================
function TabContent({
  tabId,
  mode,
}: {
  tabId: number;
  mode: 'mobile' | 'desktop';
}) {
  const isMobile = mode === 'mobile';

  if (tabId === 1) {
    // HOME
    return (
      <div className="w-full space-y-6">
        <motion.div
          variants={fadeInUp}
          className={`h-40 w-full rounded-3xl ${isMobile ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white'} shadow-lg flex items-center justify-center`}
        >
          <div className="text-center">
            <h3 className="text-xl font-bold">Document Status</h3>
            <p className="opacity-90">Pending Action</p>
          </div>
        </motion.div>
        <div className="flex gap-4 w-full">
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-32 bg-white rounded-3xl shadow-sm border border-gray-200 flex flex-col items-center justify-center"
          >
            <Zap className="text-yellow-500 mb-2" size={24} />
            <span className="text-xs font-bold text-gray-500">FAST</span>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-32 bg-white rounded-3xl shadow-sm border border-gray-200 flex flex-col items-center justify-center"
          >
            <Settings className="text-blue-500 mb-2" size={24} />
            <span className="text-xs font-bold text-gray-500">TOOLS</span>
          </motion.div>
        </div>
      </div>
    );
  }

  if (tabId === 3) {
    // SAVED (Stack)
    return (
      <div
        className="h-96 w-full flex items-center justify-center mt-4 relative"
        style={{
          backgroundImage: '/img3Bg.png',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <motion.img
          key={3} // Crucial: triggers the animation when tab changes
          src="/img3Bg.png" // Moves from style to src
          alt="Background"
          // Animation Props
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={{
            hidden: {
              opacity: 0,
              y: 100, // Starts 100px BELOW its final position
            },
            visible: {
              opacity: 1,
              y: 0, // Ends at its natural position
              transition: {
                duration: 0.6,
                ease: 'easeOut',
                staggerChildren: 0.1,
                // Alternatively, remove duration/ease and use type: "spring" for bounce:
                // type: "spring", stiffness: 120, damping: 20
              },
            },
            // Optional: slide back down on exit
            exit: {
              opacity: 0,
              y: 100,
              transition: { duration: 0.3 },
            },
          }}
          //className='z-0'
          // Tailwind Classes
          // className="w-full h-64 rounded-[3rem] shadow-2xl border border-gray-100 object-cover"
        />
        <div className="grid grid-cols-1 grid-rows-1 place-items-center w-full absolute inset-0 m-auto">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <motion.div
              key={i}
              custom={i} // Passes index to the variant
              initial="hidden"
              animate="visible"
              variants={stackCardVariant}
              style={{
                gridArea: '1/1/2/2',
                zIndex: i, // Ensures the last item (6) is visually on top
              }}
              // Added overflow-hidden so the image respects the rounded corners
              className="w-1/2 h-48 rounded-3xl shadow-xl flex flex-col items-center justify-center bg-white overflow-hidden border border-gray-200"
            >
              <img
                src="/img3.png"
                alt=""
                // Force image to cover the full card area
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={fadeInUp}
      className="h-60 w-full bg-white rounded-3xl border border-gray-200 flex items-center justify-center shadow-sm"
    >
      <p className="text-gray-400 font-medium">Content for {tabId}</p>
    </motion.div>
  );
}
