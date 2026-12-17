import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  prepareHeaders: (headers) => {
    const siteSlug = process.env.NEXT_PUBLIC_SITE_SLUG || "sand-studio";
    headers.set("x-site", siteSlug);
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Page", "Post", "Site", "Project", "Review"],
  endpoints: () => ({}),
});
