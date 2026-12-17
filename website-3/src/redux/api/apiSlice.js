import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  prepareHeaders: (headers) => {
    headers.set("x-site", process.env.NEXT_PUBLIC_SITE_SLUG || "spaces-dimension");
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Page", "Post", "Project", "Service", "Review", "Site", "Media"],
  endpoints: () => ({}),
});
