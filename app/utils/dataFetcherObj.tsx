"use client";

import { useFetch } from "@/utils/useFetch";
import Spinner from "@/components/ui/Spinner";

type DataFetcherObjProps<T> = {
  url: string;
  children: (data: T) => React.ReactNode;
};

export function DataFetcherObj<T>({ url, children }: DataFetcherObjProps<T>) {
  const { data, loading, error } = useFetch<T>(url);

  if (loading) return <Spinner />;

  if (error) return <p className="data-error">Erreur : {error}</p>;

  if (!data) return null;

  return <>{children(data)}</>;
}
