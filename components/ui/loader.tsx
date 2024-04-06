'use client';
import { fetchingData } from '@/components/store/state';
import { useAtom } from 'jotai';
import type React from 'react';
import { useEffect } from 'react';
import { Spinner } from './spinner';

const Loader = ({ children, stopLoading }: { children: React.ReactNode; stopLoading: [] | undefined }) => {
  const [loading, setLoading] = useAtom(fetchingData);
  useEffect(() => {
    if (stopLoading !== undefined) setLoading(false);
  }, [stopLoading, setLoading]); // React useEffect pitfall [dependency array referential equality] - https://dev.to/vicnovais/understanding-referential-equality-in-reacts-useeffect-2m7o

  return <div>{loading ? <Spinner>Fetching Data...</Spinner> : children}</div>;
};

export default Loader;
