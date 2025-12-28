'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'motion/react';
//import { Home, Star, Heart, Zap, Settings, PenTool } from 'lucide-react';
import { Icon1, Icon2, Icon3, Icon4, Icon5 } from '../icons/icons';

type TabData = {
  id: number;
  title: string;
  icon: React.ReactNode;
};
const tabData: TabData[] = [
  { id: 1, title: 'Document Scanner', icon: <Icon1 /> },
  { id: 2, title: 'Sign & Stamp', icon: <Icon2 /> },
  { id: 3, title: 'Batch Scanning', icon: <Icon3 /> },
  { id: 4, title: 'Advanced Filters', icon: <Icon4 /> },
  { id: 5, title: 'Export & Share', icon: <Icon5 /> },
];
export default function AnimatedTabsPageNew() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [isTablet, setIsTablet] = useState(false);
  // --- ANIMATIONS ---
  // eslint-disable-next-line
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  };
  const stackCardVariant: Variants = {
    hidden: { opacity: 0, y: 200, scale: 0.5 },

    // Now accepts an object instead of just a number
    visible: ({ i, isTablet }: { i: number; isTablet: boolean }) => ({
      opacity: 1,
      // If Tablet: move up by only 10px (tighter). If Desktop: move up by 20px.
      y: i * (isTablet ? -18 : -20),
      scale: 1 - i * (isTablet ? 0.2 : 0.1),
      zIndex: 3 - i,
      transition: {
        delay: 0.1 + i * 0.15,
        type: 'spring',
        stiffness: 120,
      },
    }),
  };

  const itemVariantTab5: Variants = {
    hidden: { opacity: 0, y: 200, scale: 0.5 },
    visible: (i: number) => ({
      opacity: 1,
      y: i * -20,
      // scale: 1 - i * 0.1,
      // zIndex: 3 - i,
      transition: { delay: 0.1 + i * 0.15, type: 'spring', stiffness: 120 },
    }),
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 }, // Added a tiny 'y' slide for smoother feel
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };
  const tab2imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0 }, // Added a tiny 'y' slide for smoother feel
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };
  // 1. Update the variants for the Left/Right bars
  const tab4imageVariants: Variants = {
    hidden: {
      opacity: 0,
      // Optional: Add a small slide effect for the bars too
      x: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: 1.0, // <--- THIS is the fix. Wait 1 second before starting.
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 }, // Ensure they fade out smoothly
    },
  };
  useEffect(() => {
    // 768px is the standard Tailwind 'md' breakpoint
    const checkSize = () =>
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);

    // Initial check
    checkSize();

    // Listen for resize
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);
  return (
    <div className="h-screen md:min-h-screen w-full py-12">
      {activeTab === 1 && (
        <AnimatePresence mode="wait">
          <div className="flex flex-col-reverse  md:flex-row justify-center items-center gap-8 px-0 md:px-12 lg:px-0  md:pt-32">
            <motion.div className="max-w-xl flex">
              <motion.img
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="exit"
                src="/img1.png"
                alt=""
                className="h-72 w-full md:h-auto object-contain"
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
                      //staggerChildren: 0.1,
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
              />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    // This is the key part:
                    staggerChildren: 0.5, // Delay between each child
                    delayChildren: 0.2, // Initial delay before the first one starts
                  },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.3 },
                },
              }}
              className="flex flex-col text-center md:text-right max-w-xl px-19"
            >
              <motion.h1
                variants={itemVariants}
                className="text-[#0381FF] font-extrabold
"
              >
                Document Scanner
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-[#0B122A] text-3xl font-bold pt-4 pb-5"
              >
                Scan with Ease
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-[#0B172A] text-center md:text-right"
              >
                Scan any document instantly with your mobile device by just a
                few steps. Save as PDF,JPG,ZIP,TXT and Word format.
              </motion.p>
              <div className="text-center md:text-right pt-8">
                <button
                  className="py-4 px-5 text-[#0B172A] text-xl rounded-xs border border-[#00000029] cursor-pointer hover:bg-[#0381FF] hover:text-white transition duration-300"
                  type="button"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
      {activeTab === 2 && (
        <AnimatePresence mode="wait">
          <div className="flex flex-col-reverse  md:flex-row justify-center items-center gap-8 px-0 md:px-12 lg:px-0  md:pt-32">
            <motion.div
              className="max-w-xl flex relative"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.img
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="exit"
                src="/img2.png"
                alt=""
                className="h-72 w-full md:h-auto object-contain"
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
              />
              <motion.img
                variants={tab2imageVariants}
                src="/img2Icon2.png"
                alt=""
                className="absolute bottom-[20%] left-[-30%] w-28 md:w-auto"
              />
              <motion.img
                variants={tab2imageVariants}
                src="/img2Icon1.png"
                alt=""
                className="absolute top-[20%] right-[-30%] w-28 md:w-auto"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col text-center md:text-right max-w-xl px-19"
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    // This is the key part:
                    staggerChildren: 0.5, // Delay between each child
                    delayChildren: 0.2, // Initial delay before the first one starts
                  },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.3 },
                },
              }}
            >
              <motion.h1
                variants={itemVariants}
                className="text-[#0381FF] font-extrabold
"
              >
                Document Scanner
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-[#0B122A] text-3xl font-bold pt-4 pb-5 "
              >
                Scan with Ease
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-[#0B172A] text-center md:text-right"
              >
                Scan any document instantly with your mobile device by just a
                few steps. Save as PDF,JPG,ZIP,TXT and Word format. 2323232 göt
              </motion.p>
              <div className="text-center md:text-right pt-8">
                <button
                  className="py-4 px-5 text-[#0B172A] text-xl rounded-xs border border-[#00000029] cursor-pointer hover:bg-[#0381FF] hover:text-white transition duration-300"
                  type="button"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
      {activeTab === 3 && (
        <AnimatePresence mode="wait">
          <div className="flex flex-col-reverse  md:flex-row justify-center items-center gap-8 px-0 md:px-12 lg:px-0  md:pt-32">
            <motion.div
              className="max-w-xl flex relative"
              //   style={{
              //     backgroundImage: '/img3Bg.png',
              //     backgroundSize: 'cover',
              //     backgroundPosition: 'center',
              //   }}
            >
              <motion.img
                key={3} // Crucial: triggers the animation when tab changes
                src="/img3Bg.png" // Moves from style to src
                alt="Background"
                // Animation Props
                className="h-72 w-full md:h-auto object-contain"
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
              />
              <div className="grid grid-cols-1 grid-rows-1 place-items-center w-full absolute inset-0 m-auto top-12">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    // PASS BOTH VALUES HERE
                    custom={{ i, isTablet }}
                    initial="hidden"
                    animate="visible"
                    variants={stackCardVariant}
                    style={{
                      gridArea: '1/1/2/2',
                      // Note: Removed zIndex from here because it's handled in the variant
                    }}
                    className="px-8 py-6 md:p-0"
                  >
                    <img
                      src="/img3.png"
                      alt=""
                      className="w-full object-cover h-8/12 lg:h-full"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col text-center md:text-right max-w-xl px-19"
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    // This is the key part:
                    staggerChildren: 0.5, // Delay between each child
                    delayChildren: 0.2, // Initial delay before the first one starts
                  },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.3 },
                },
              }}
            >
              <motion.h1
                variants={itemVariants}
                className="text-[#0381FF] font-extrabold
"
              >
                Document Scanner
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-[#0B122A] text-3xl font-bold pt-4 pb-5"
              >
                Scan with Ease
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-[#0B172A] text-center md:text-right"
              >
                Scan any document instantly with your mobile device by just a
                few steps. Save as PDF,JPG,ZIP,TXT and Word format. 2323232 göt
              </motion.p>
              <div className="text-center md:text-right pt-8">
                <button
                  className="py-4 px-5 text-[#0B172A] text-xl rounded-xs border border-[#00000029] cursor-pointer hover:bg-[#0381FF] hover:text-white transition duration-300"
                  type="button"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
      {activeTab === 4 && (
        <AnimatePresence mode="wait">
          <div className="flex flex-col-reverse  md:flex-row justify-center items-center gap-8 px-0 md:px-12 lg:px-0  md:pt-32">
            <motion.div
              className="max-w-xl flex relative"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.img
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="exit"
                src="/img4Bg.png"
                alt=""
                className="h-72 w-full md:h-auto object-contain"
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
                    },
                  },
                  // Optional: slide back down on exit
                  exit: {
                    opacity: 0,
                    y: 100,
                    transition: { duration: 0.3 },
                  },
                }}
              />
              <motion.img
                variants={tab4imageVariants}
                src="/img4LeftBar.png"
                alt=""
                className="absolute top-[20%] left-[-10%] h-[80%] lg:h-auto"
              />
              <motion.img
                variants={tab4imageVariants}
                src="/img4RightBar.png"
                alt=""
                className="absolute top-[20%] right-[-10%] h-[80%] lg:h-auto"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col text-center md:text-right max-w-xl px-19"
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    // This is the key part:
                    staggerChildren: 0.5, // Delay between each child
                    delayChildren: 0.2, // Initial delay before the first one starts
                  },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.3 },
                },
              }}
            >
              <motion.h1
                variants={itemVariants}
                className="text-[#0381FF] font-extrabold
"
              >
                Document Scanner
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-[#0B122A] text-3xl font-bold pt-4 pb-5"
              >
                Scan with Ease
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-[#0B172A] text-center md:text-right"
              >
                Scan any document instantly with your mobile device by just a
                few steps. Save as PDF,JPG,ZIP,TXT and Word format. 2323232 göt
              </motion.p>
              <div className="text-center md:text-right pt-8">
                <button
                  className="py-4 px-5 text-[#0B172A] text-xl rounded-xs border border-[#00000029] cursor-pointer hover:bg-[#0381FF] hover:text-white transition duration-300"
                  type="button"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
      {activeTab === 5 && (
        <AnimatePresence mode="wait">
          <div className="flex flex-col-reverse  md:flex-row justify-center items-center gap-8 px-0 md:px-12 lg:px-0  md:pt-32">
            <motion.div
              className="max-w-xl flex relative"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    // This is the key part:
                    staggerChildren: 0.5, // Delay between each child
                    delayChildren: 0.2, // Initial delay before the first one starts
                  },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.3 },
                },
              }}
            >
              <motion.img
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="exit"
                src="/img5.png"
                alt=""
                className="h-72 w-full md:h-auto object-contain"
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
                    },
                  },
                  // Optional: slide back down on exit
                  exit: {
                    opacity: 0,
                    y: 100,
                    transition: { duration: 0.3 },
                  },
                }}
              />
              {[0, 1, 2].map((i) => (
                <motion.img
                  key={i}
                  custom={i}
                  variants={itemVariantTab5}
                  src={
                    i === 0
                      ? '/pdf.png'
                      : i === 1
                        ? '/img5Icon1.png'
                        : '/img5Icon3.png'
                  }
                  alt=""
                  className={
                    i === 0
                      ? 'absolute bottom-[-15%] left-[-5%] w-1/2'
                      : i === 1
                        ? 'absolute bottom-[-15%] left-[25%] w-1/2'
                        : 'absolute bottom-[-20%] right-[-5%] w-1/2'
                  }
                />
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col text-center md:text-right max-w-xl px-19"
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    // This is the key part:
                    staggerChildren: 0.5, // Delay between each child
                    delayChildren: 0.2, // Initial delay before the first one starts
                  },
                },
                exit: {
                  opacity: 0,
                  transition: { duration: 0.3 },
                },
              }}
            >
              <motion.h1
                variants={itemVariants}
                className="text-[#0381FF] font-extrabold
"
              >
                Document Scanner
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-[#0B122A] text-3xl font-bold pt-4 pb-5"
              >
                Scan with Ease
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-[#0B172A] text-center md:text-right"
              >
                Scan any document instantly with your mobile device by just a
                few steps. Save as PDF,JPG,ZIP,TXT and Word format. 2323232 göt
              </motion.p>
              <div className="text-center md:text-right pt-8">
                <button
                  className="py-4 px-5 text-[#0B172A] text-xl rounded-xs border border-[#00000029] cursor-pointer hover:bg-[#0381FF] hover:text-white transition duration-300"
                  type="button"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}

      <nav className="w-full  h-auto">
        <div className="flex md:grid md:grid-cols-5 overflow-x-auto md:overflow-visible pb-4 md:pb-0 px-4 divide-x-2 divide-[rgba(0,0,0,0.08)]">
          {tabData &&
            tabData.map((item) => (
              <div
                key={item.id}
                className="min-w-72 md:min-w-0 bg-linear-to-br    shrink-0 hover:bg-[rgba(3,129,255,0.03)]"
                onClick={() => setActiveTab(item.id)}
              >
                <div className="icon-wrapper group text-center justify-center flex flex-row md:flex-col xl:flex-row items-center gap-4 p-8 cursor-pointer">
                  <div className="icon-wrapper-inside flex justify-center items-center">
                    {item.icon}
                  </div>
                  <p className="text-xl font-normal group-hover:text-[#0381ff] transition-colors">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </nav>
    </div>
  );
}
