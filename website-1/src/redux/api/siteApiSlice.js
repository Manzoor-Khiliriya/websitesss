
import { apiSlice } from "./apiSlice";

export const siteApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublicSite: builder.query({
      query: () => "/public/site",
      providesTags: ["Site"],
    }),
  }),
});

export const {
  useGetPublicSiteQuery,
} = siteApiSlice;
