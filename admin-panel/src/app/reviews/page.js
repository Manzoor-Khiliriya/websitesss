"use client";
import AdminLayout from "@/components/layout/AdminLayout";
import CollectionManager from "@/components/content/CollectionManager";
import {
  useGetReviewsQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} from "@/redux/api/reviewApiSlice";

export default function ReviewsPage() {
  return <AdminLayout><div className="p-4 md:p-8"><CollectionManager kind="reviews" useList={useGetReviewsQuery} useCreate={useCreateReviewMutation} useUpdate={useUpdateReviewMutation} useDelete={useDeleteReviewMutation} /></div></AdminLayout>;
}
