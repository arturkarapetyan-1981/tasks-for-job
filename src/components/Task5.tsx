'use client';

import { useState } from 'react';
import useSWR from 'swr';

import styles from './page.module.css';
import { fetchOnePost } from './libs/fetchOnePost';

interface Post {
  title: string;
  body: string;
}

const SWR_KEY = 'post_data';

const ComponentOne: React.FC = () => {
  const { data } = useSWR<Post>(SWR_KEY, () => fetchOnePost());

  return data ? (
    <div className={styles.card}>
      <h2>{data.title}</h2>
      <p>{data.body}</p>
      <span>ComponentOne</span>
    </div>
  ) : (
    <div>...Loading ComponentOne</div>
  );
};

const ComponentTwo: React.FC = () => {
  const { data } = useSWR<Post>(SWR_KEY, () => fetchOnePost());

  return data ? (
    <div className={styles.card}>
      <h2>{data.title}</h2>
      <p>{data.body}</p>
      <span>ComponentTwo</span>
    </div>
  ) : (
    <div>...Loading ComponentTwo</div>
  );
};

const Home: React.FC = () => {
  const [showComponentTwo, setShowComponentTwo] = useState(false);

  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <ComponentOne />

        {showComponentTwo ? (
          <ComponentTwo />
        ) : (
          <button className={styles.btn} onClick={() => setShowComponentTwo(true)}>
            Show ComponentTwo
          </button>
        )}
      </div>
    </main>
  );
};

export default Home;


