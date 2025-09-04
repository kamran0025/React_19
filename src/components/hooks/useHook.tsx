"use client";
import { fetchPhoto } from "@/actions/fetchPhoto";
import { Suspense } from "react";
import ErrorBoundary from "../errorBoundary/errorBoundary";
import PhotoCard from "./PhotoCard";

export interface USEProps {
  _id: number;
  thumbnailUrl: string;
  title: string;
  url: string;
}

export interface APIRESPONSE{
  data: USEProps[];
  currentPage: number;
  totalPages: number;
  perPage: number;
  totalPhotos: number;
}

const UseHook = () => {
const apiResponse:Promise<APIRESPONSE> = fetchPhoto();

  return (
    <ErrorBoundary fallback={<div>Error loading data</div>}>
      <Suspense fallback={<div>Loading...</div>}>
        <PhotoCard response={apiResponse} />
      </Suspense>
    </ErrorBoundary>
    
  );
};

export default UseHook;
