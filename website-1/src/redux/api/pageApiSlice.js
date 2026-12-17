
import { apiSlice } from "./apiSlice";

export const pageApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublicPage: builder.query({
      query: (slug) => `/public/pages/${slug}`,
      providesTags: (result, error, slug) => [
        { type: "Page", id: slug },
      ],
    }),
  }),
});

export const {
  useGetPublicPageQuery,
} = pageApiSlice;
