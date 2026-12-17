
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,

  prepareHeaders: (headers) => {
    // Identify which website is requesting content.
    headers.set(
      "x-site",
      process.env.NEXT_PUBLIC_SITE_SLUG
    );

    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Page", "Post", "Site"],
  endpoints: () => ({}),
});
