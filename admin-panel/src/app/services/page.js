"use client";
import AdminLayout from "@/components/layout/AdminLayout";
import CollectionManager from "@/components/content/CollectionManager";
import {
  useGetServicesQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
} from "@/redux/api/serviceApiSlice";

export default function ServicesPage() {
  return <AdminLayout><div className="p-4 md:p-8"><CollectionManager kind="services" useList={useGetServicesQuery} useCreate={useCreateServiceMutation} useUpdate={useUpdateServiceMutation} useDelete={useDeleteServiceMutation} /></div></AdminLayout>;
}
