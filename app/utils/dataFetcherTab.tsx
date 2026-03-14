"use client";

import { useFetch } from "./useFetch";
import Spinner from "@/components/ui/Spinner";

type DataFetcherTabProps<T> = {
  url: string;
  children: (data: T[]) => React.ReactNode;
};

export function DataFetcherTab<T>({ url, children }: DataFetcherTabProps<T>) {
  const { data, loading, error } = useFetch<T[]>(url);

  if (loading) return <Spinner />;

  if (error) return <p className="data-error">Erreur : {error}</p>;

  if (!data) return null;

  return <>{children(data)}</>;
}
