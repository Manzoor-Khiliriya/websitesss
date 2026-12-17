"use client";
import AdminLayout from "@/components/layout/AdminLayout";
import CollectionManager from "@/components/content/CollectionManager";
import {
  useGetProjectsQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} from "@/redux/api/projectApiSlice";

export default function ProjectsPage() {
  return <AdminLayout><div className="p-4 md:p-8"><CollectionManager kind="projects" useList={useGetProjectsQuery} useCreate={useCreateProjectMutation} useUpdate={useUpdateProjectMutation} useDelete={useDeleteProjectMutation} /></div></AdminLayout>;
}
