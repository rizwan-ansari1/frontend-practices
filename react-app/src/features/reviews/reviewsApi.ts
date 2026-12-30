import {
  createApi,
  CreateApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import type { Review } from "../../types";

export const reviewsApi = createApi({
  reducerPath: "reviewsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/comments" }),
  tagTypes: ["Reviews"],
  endpoints: (builder) => ({
    getReviews: builder.query<{ comments: Review[] }, number>({
      query: (productId) => `/post/${productId}`,
      providesTags: (_results, _error, productId) => [
        { type: "Reviews", id: productId },
      ],
    }),
    addReviews: builder.mutation<Review, { productId: number; body: string }>({
      query: ({ productId, body }) => ({
        url: "/add",
        method: "POST",
        body: { body, postId: productId, userId: 1 },
      }),
      invalidatesTags: (_result, _error, { productId }) => [
        { type: "Reviews", id: productId },
      ],
    }),
  }),
});

export const { useGetReviewsQuery, useAddReviewsMutation } = reviewsApi;
