import styles from './App.module.css';
import AnimatedTabsPageNew from './components/myPageNew';

export function App() {
  return (
    <>
      <header></header>
      <main className={styles.main}>
        <AnimatedTabsPageNew />
      </main>
    </>
  );
}
