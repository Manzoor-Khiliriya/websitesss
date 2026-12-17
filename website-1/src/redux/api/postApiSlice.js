
import { apiSlice } from "./apiSlice";

export const postApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublicPosts: builder.query({
      query: () => "/public/posts",
      providesTags: ["Post"],
    }),

    getPublicPostBySlug: builder.query({
      query: (slug) => `/public/posts/${slug}`,
      providesTags: (result, error, slug) => [
        { type: "Post", id: slug },
      ],
    }),
  }),
});

export const {
  useGetPublicPostsQuery,
  useGetPublicPostBySlugQuery,
} = postApiSlice;
