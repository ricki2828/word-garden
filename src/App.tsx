import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProgressStore } from './stores/useProgressStore';
import { useGardenStore } from './stores/useGardenStore';
import { HomeScreen } from './screens/HomeScreen';
import { SessionScreen } from './screens/SessionScreen';
import { GardenScreen } from './screens/GardenScreen';
import { ParentScreen } from './screens/ParentScreen';

type Screen = 'home' | 'session' | 'garden' | 'parent';

function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const init = useProgressStore((s) => s.init);
  const initGarden = useGardenStore((s) => s.init);
  const progress = useProgressStore((s) => s.progress);
  const loaded = useProgressStore((s) => s.loaded);

  useEffect(() => {
    // Initialize progress store
    init();
  }, [init]);

  useEffect(() => {
    // Initialize garden store once progress is loaded
    if (loaded) {
      initGarden(progress);
    }
  }, [loaded, progress, initGarden]);

  const navigate = (newScreen: Screen) => {
    setScreen(newScreen);
  };

  // Screen transition variants
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
    }),
  };

  // Determine direction based on screen order
  const screenOrder: Screen[] = ['home', 'session', 'garden', 'parent'];
  const [previousScreen, setPreviousScreen] = useState<Screen>('home');
  const direction = screenOrder.indexOf(screen) > screenOrder.indexOf(previousScreen) ? 1 : -1;

  useEffect(() => {
    setPreviousScreen(screen);
  }, [screen]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-sky-200 to-green-100">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={screen}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="absolute inset-0"
        >
          {screen === 'home' && <HomeScreen navigate={navigate} />}
          {screen === 'session' && <SessionScreen navigate={navigate} />}
          {screen === 'garden' && <GardenScreen navigate={navigate} />}
          {screen === 'parent' && <ParentScreen navigate={navigate} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
