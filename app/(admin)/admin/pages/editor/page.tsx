
"use client";

import React, { useEffect, useState } from "react";
import {
  Edit,
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  FileText,
  Trash2,
  Copy,
  X,
  List,
  LayoutGrid,
} from "lucide-react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/app/lib/axios";
import toast from "react-hot-toast";

const Page = () => {
  const router = useRouter();

  const [pages, setPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [duplicating, setDuplicating] = useState(false);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const limit = 10;

  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [duplicatePage, setDuplicatePage] = useState<any>(null);
  const [newPageName, setNewPageName] = useState("");
  const [newPageSlug, setNewPageSlug] = useState("");

  
  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchPages();
    }, 400);

    return () => clearTimeout(timeout);
  }, [page, search]);

  const fetchPages = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get(
        `/admin/pageInfo?search=${search}&page=${page}&limit=${limit}`
      );

      setPages(res.data.data || []);
      setPagination(res.data?.pagination);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicate = async () => {
    if (!duplicatePage) return;

    try {
      setDuplicating(true);

      await axiosInstance.post(`/admin/pageInfo/${duplicatePage.name.toLowerCase()}`,
        {
          name: newPageName,
          slug: newPageSlug,
          duplicateOf: duplicatePage.seoMeta.duplicateOf || duplicatePage.name.toLowerCase(),
        }
      );

      toast.success("Page duplicated successfully!");

      setShowDuplicateModal(false);
      setDuplicatePage(null);
      setNewPageName("");
      setNewPageSlug("");

      fetchPages();
    } catch (err: any) {
      console.error("Duplicate error:", err);

      toast.error(
        err.response?.data?.message || "Failed to duplicate page"
      );
    } finally {
      setDuplicating(false);
    }
  };

  const openDuplicateModal = (
    pageItem: any,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();

    console.log('page Item',pageItem);

    setDuplicatePage(pageItem);
    setNewPageName(`${pageItem.name} (Copy)`);
    setNewPageSlug(
      `${pageItem.slug || pageItem.name.toLowerCase()}-copy`
    );

    setShowDuplicateModal(true);
  };

  const closeDuplicateModal = () => {
    setShowDuplicateModal(false);
    setDuplicatePage(null);
    setNewPageName("");
    setNewPageSlug("");
  };

  
  const openDeleteModal = async (
    pageItem: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${pageItem}"?`
    );

    if (!confirmDelete) return;

    try {
      const response = await axiosInstance.delete(
        `/admin/pageInfo/${pageItem}`
      );

      console.log(response, "response");

      toast.success("Page deleted successfully!");

      fetchPages();
    } catch (error) {
      console.log(error, "delete error");

      toast.error("Failed to delete the page.");
    }
  };

  
  return (
    <div className="min-h-screen bg-[#f7f8fa] p-3 sm:p-5">


      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        {/* Title */}
        <div className="w-full lg:w-auto">
          <h1 className="text-2xl font-bold tracking-tight text-[#172b4d] sm:text-[28px]">
            Pages
          </h1>

          <p className="mt-0.5 text-sm text-[#5f6f82]">
            Manage all website pages ({pagination?.total || 0})
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">

          {/* Search */}
          <div className="relative min-w-[180px] flex-1 sm:w-64 sm:flex-none">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search page..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-xl border border-[#dfe4ea] bg-white pl-10 pr-3 text-sm font-medium text-[#253b58] outline-none placeholder:font-normal focus:border-[#f36d45] focus:ring-2 focus:ring-[#f36d45]/10"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center rounded-xl border border-[#dfe4ea] bg-white p-1">

            {/* List */}
            <button
              onClick={() => setViewMode("list")}
              className={`h-8 w-8 rounded-lg flex items-center justify-center transition ${
                viewMode === "list"
                  ? "bg-orange-500 text-white"
                  : "text-gray-500 hover:bg-orange-50"
              }`}
              title="List view"
            >
              <List size={19} />
            </button>

            {/* Grid */}
            <button
              onClick={() => setViewMode("grid")}
              className={`h-8 w-8 rounded-lg flex items-center justify-center transition ${
                viewMode === "grid"
                  ? "bg-orange-500 text-white"
                  : "text-gray-500 hover:bg-orange-50"
              }`}
              title="Grid view"
            >
              <LayoutGrid size={19} />
            </button>
          </div>

          {/* Create */}
          <button
            onClick={() => router.push("/admin/pages/editor/new") }
            className="flex h-10 items-center gap-2 rounded-xl bg-[#f36d45] px-4 text-sm font-semibold text-white transition hover:bg-[#dc5c36]">
              
            <Plus size={18} />
            Create
          </button>
        </div>
      </div>

      {loading ? (

        /* ================= LOADING ================= */
        <div
          className={
            viewMode === "grid"
              ? "grid md:grid-cols-2 xl:grid-cols-3 gap-5"
              : "bg-white rounded-2xl border border-gray-200 overflow-hidden"
          }
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={
                viewMode === "grid"
                  ? "h-40 rounded-2xl bg-white animate-pulse"
                  : "h-20 border-b border-gray-100 bg-white animate-pulse"
              }
            />
          ))}
        </div>

      ) : (
        <>
        
          {viewMode === "grid" && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

              {pages.map((pageItem) => (
                <div
                  key={pageItem._id}
                  onClick={() =>
                    router.push(
                      `/admin/pages/editor/${pageItem.slug}`
                    )
                  }
                  className="group cursor-pointer rounded-2xl border border-[#e0e4e9] bg-white p-4 transition hover:border-[#f0b9a6]"
                >
                  <div className="flex justify-between gap-4">

                    {/* Page Information */}
                    <div className="min-w-0">

                      <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                          <FileText
                            size={20}
                            className="text-orange-500"
                          />
                        </div>

                        <div className="min-w-0">
                          <h2 className="truncate text-base font-semibold text-[#172b4d]">
                            {pageItem.name}
                          </h2>

                          <p className="text-sm text-gray-500 mt-0.5 truncate">
                            /{pageItem.slug}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-gray-500">
                        Manage page content & SEO
                      </p>

                      <div className="mt-3">
                        <span
                          className={`inline-flex px-3 py-1.5 rounded-full text-xs font-medium ${
                            pageItem.seoMeta?.isPublished
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {pageItem.seoMeta?.isPublished
                            ? "Published"
                            : "Draft"}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div
                      className="flex shrink-0 flex-col gap-1.5"
                      onClick={(e) =>
                        e.stopPropagation()
                      }
                    >

                      {/* Duplicate */}
                      <button
                        onClick={(e) =>
                          openDuplicateModal(
                            pageItem,
                            e
                          )
                        }
                        className="group/btn flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 transition hover:bg-blue-500"
                        title="Duplicate page"
                      >
                        <Copy
                          className="text-blue-600 group-hover/btn:text-white transition"
                          size={17}
                        />
                      </button>

                      {/* Edit */}
                      <button
                        onClick={() =>
                          router.push(
                            `/admin/pages/editor/${pageItem.slug}`
                          )
                        }
                        className="group/btn flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 transition hover:bg-orange-500"
                        title="Edit page"
                      >
                        <Edit
                          className="text-orange-500 group-hover/btn:text-white transition"
                          size={17}
                        />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={(e) =>
                          openDeleteModal(
                            pageItem.name,
                            e
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-500 hover:text-white"
                        title="Delete page"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {viewMode === "list" && (
            <div className="overflow-hidden rounded-2xl border border-[#e0e4e9] bg-white">

              {/* List Header */}
              <div className="hidden grid-cols-[minmax(200px,1fr)_130px_160px_100px_120px] gap-3 border-b border-[#e7e9ed] bg-[#fbf7f4] px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#4a5668] xl:grid">
                <div>Page</div>
                <div>Template</div>
                <div>Slug</div>
                <div>Status</div>
                <div className="text-right">
                  Actions
                </div>
              </div>

              {/* List Items */}
              {pages.map((pageItem, index) => (
                <div
                  key={pageItem._id}
                  onClick={() =>
                    router.push(
                      `/admin/pages/editor/${pageItem.slug}`
                    )
                  }
                  className={`group grid cursor-pointer grid-cols-1 items-center gap-3 px-4 py-3 transition hover:bg-orange-50/40 xl:grid-cols-[minmax(200px,1fr)_130px_160px_100px_120px] ${
                    index !== pages.length - 1
                      ? "border-b border-gray-100"
                      : ""
                  }`}
                >

                  {/* Page */}
                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                      <FileText
                        size={20}
                        className="text-orange-500"
                      />
                    </div>

                    <div className="min-w-0">
                      <h2 className="font-semibold text-gray-900 truncate">
                        {pageItem.name}
                      </h2>

                      <p className="truncate text-xs text-gray-500">
                        /{pageItem.slug}
                      </p>
                    </div>
                  </div>

                  <div className="truncate text-sm text-gray-600">{pageItem.seoMeta?.template || "—"}</div>

                  {/* Slug */}
                  <div className="truncate text-sm text-gray-600">
                    /{pageItem.slug}
                  </div>

                  {/* Status */}
                  <div>
                    <span
                      className={`inline-flex px-3 py-1.5 rounded-full text-xs font-medium ${
                        pageItem.seoMeta?.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {pageItem.seoMeta?.isPublished
                        ? "Published"
                        : "Draft"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div
                    className="flex justify-end gap-2"
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                  >

                    <button
                      onClick={(e) =>
                        openDuplicateModal(
                          pageItem,
                          e
                        )
                      }
                      className="group/btn flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 transition hover:bg-blue-500"
                      title="Duplicate"
                    >
                      <Copy
                        size={17}
                        className="text-blue-600 group-hover/btn:text-white"
                      />
                    </button>

                    <button
                      onClick={() =>
                        router.push(
                          `/admin/pages/editor/${pageItem.slug}`
                        )
                      }
                      className="group/btn flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 transition hover:bg-orange-500"
                      title="Edit"
                    >
                      <Edit
                        size={17}
                        className="text-orange-500 group-hover/btn:text-white"
                      />
                    </button>

                    <button
                      onClick={(e) =>
                        openDeleteModal(
                          pageItem.name,
                          e
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-500 hover:text-white"
                      title="Delete"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {pages.length === 0 && (
            <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center mt-8">
              <div className="h-14 w-14 rounded-2xl bg-orange-50 mx-auto flex items-center justify-center">
                <FileText
                  size={25}
                  className="text-orange-500"
                />
              </div>

              <h3 className="text-xl font-semibold mt-4">
                No Pages Found
              </h3>

              <p className="text-gray-500 mt-2">
                Try another search.
              </p>
            </div>
          )}
        </>
      )}

      {!loading &&
        pagination &&
        pagination.totalPages > 1 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">

            {/* Previous */}
            <button
              disabled={!pagination.hasPrevPage}
              onClick={() =>
                setPage((p) => p - 1)
              }
              className="h-10 px-4 border border-gray-200 bg-white rounded-lg disabled:opacity-40 hover:bg-orange-50 transition"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Pages */}
            {Array.from(
              { length: Math.min(5, pagination.totalPages) },
              (_, i) => Math.max(1, Math.min(page - 2, pagination.totalPages - 4)) + i,
            ).map((item) => (
              <button
                key={item}
                onClick={() => setPage(item)}
                className={`h-9 w-9 rounded-lg border text-sm transition ${
                  item === pagination.page
                    ? "bg-orange-500 text-white border-orange-500"
                    : "bg-white border-gray-200 hover:bg-orange-50"
                }`}
              >
                {item}
              </button>
            ))}

            {/* Next */}
            <button
              disabled={!pagination.hasNextPage}
              onClick={() =>
                setPage((p) => p + 1)
              }
              className="h-10 px-4 border border-gray-200 bg-white rounded-lg disabled:opacity-40 hover:bg-orange-50 transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

      {showDuplicateModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/30 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-5">

            {/* Modal Header */}
            <div className="mb-3 flex items-center justify-between">

              <h3 className="text-lg font-semibold text-[#172b4d]">
                Duplicate Page
              </h3>

              <button
                onClick={closeDuplicateModal}
                className="p-1 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Page Info */}
            <p className="mb-4 text-sm text-gray-600">
              Duplicating:{" "}
              <span className="font-semibold">
                {duplicatePage?.name}
              </span>
            </p>

            {/* Form */}
            <div className="space-y-3">

              {/* Page Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Page Name *
                </label>

                <input
                  type="text"
                  value={newPageName}
                  onChange={(e) =>
                    setNewPageName(e.target.value)
                  }
                  className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm font-medium text-[#253b58] outline-none focus:border-[#f36d45] focus:ring-2 focus:ring-[#f36d45]/10"
                  placeholder="Enter new page name"
                />
              </div>

              {/* Page Slug */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Page Slug *
                </label>

                <input
                  type="text"
                  value={newPageSlug}
                  onChange={(e) =>
                    setNewPageSlug(
                      e.target.value
                        .toLowerCase()
                        .replace(/\s+/g, "_")
                    )
                  }
                  className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm font-medium text-[#253b58] outline-none focus:border-[#f36d45] focus:ring-2 focus:ring-[#f36d45]/10"
                  placeholder="Enter new page slug"
                />

                <p className="text-xs text-gray-500 mt-1">
                  Slug will be used in the URL: /{" "}
                  {newPageSlug || "page-slug"}
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-5 flex gap-2">

              {/* Cancel */}
              <button
                onClick={closeDuplicateModal}
                className="h-9 flex-1 rounded-lg border border-gray-200 text-sm font-semibold transition hover:bg-gray-50"
              >
                Cancel
              </button>

              {/* Duplicate */}
              <button
                onClick={handleDuplicate}
                disabled={
                  !newPageName.trim() ||
                  !newPageSlug.trim() ||
                  duplicating
                }
                className="flex h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-[#f36d45] text-sm font-semibold text-white transition hover:bg-[#dc5c36] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {duplicating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Duplicating...
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    Duplicate
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;









// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   Edit,
//   Plus,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   FileText,
//   Trash2,
//   Copy,
//   X,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import axiosInstance from "@/app/lib/axios";
// import toast from "react-hot-toast";

// const Page = () => {
//   const router = useRouter();

//   const [pages, setPages] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [duplicating, setDuplicating] = useState(false);

//   const [search, setSearch] = useState("");

//   const [page, setPage] = useState(1);
//   const limit = 10;

//   const [pagination, setPagination] = useState({
//     page: 1,
//     totalPages: 1,
//     total: 0,
//     hasNextPage: false,
//     hasPrevPage: false,
//   });

//   // Duplicate modal state
//   const [showDuplicateModal, setShowDuplicateModal] = useState(false);
//   const [duplicatePage, setDuplicatePage] = useState<any>(null);
//   const [newPageName, setNewPageName] = useState("");
//   const [newPageSlug, setNewPageSlug] = useState("");

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       fetchPages();
//     }, 400);

//     return () => clearTimeout(timeout);
//   }, [page, search]);

//   const fetchPages = async () => {
//     try {
//       setLoading(true);

//       const res = await axiosInstance(
//         `/admin/pageInfo?search=${search}&page=${page}&limit=${limit}`
//       );

//       setPages(res.data.data || []);
//       console.log(res.data)
//       setPagination(res.data?.pagination);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDuplicate = async () => {
//     if (!duplicatePage) return;

//     try {
//       setDuplicating(true);

//       // Correct API endpoint: POST /api/admin/pageInfo/[name]
//       await axiosInstance.post(
//         `/admin/pageInfo/${duplicatePage.name.toLowerCase()}`,
//         {
//           name: newPageName,
//           slug: newPageSlug,
//           duplicateOf : duplicatePage.name.toLowerCase()
//         }
//       );

//       toast.success("Page duplicated successfully!");
//       setShowDuplicateModal(false);
//       setDuplicatePage(null);
//       setNewPageName("");
//       setNewPageSlug("");
      
//       // Refresh the page list
//       fetchPages();
//     } catch (err: any) {
//       console.error("Duplicate error:", err);
//       toast.error(err.response?.data?.message || "Failed to duplicate page");
//     } finally {
//       setDuplicating(false);
//     }
//   };

//   const openDuplicateModal = (pageItem: any, e: React.MouseEvent) => {
//     e.stopPropagation(); // Prevent card click
//     setDuplicatePage(pageItem);
//     setNewPageName(`${pageItem.name} (Copy)`);
//     setNewPageSlug(`${pageItem.slug || pageItem.name.toLowerCase()}-copy`);
//     setShowDuplicateModal(true);
//   };

//   const closeDuplicateModal = () => {
//     setShowDuplicateModal(false);
//     setDuplicatePage(null);
//     setNewPageName("");
//     setNewPageSlug("");
//   };

  
//   const openDeleteModal = async (pageItem: any, e: React.MouseEvent) => {
//     e.stopPropagation(); // Prevent card click

//     // 1. Show confirmation alert
//     const confirmDelete = window.confirm(`Are you sure you want to delete "${pageItem}"?`);
    
//     // 2. Exit function if the user clicks "Cancel"
//     if (!confirmDelete) return;

//     try {
//       // 3. Make the API request if confirmed
//       const response = await axiosInstance.delete(
//         `/admin/pageInfo/${pageItem}`
//       );
      
//       console.log(response, 'response');
      
//       // 4. Show success toast (Changed from .error to .success)
//       toast.success("Page deleted successfully!");
//       fetchPages();

//     } catch (error) {
//       console.log(error, "delete error");
//       toast.error("Failed to delete the page.");
//     }
// };

  
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Header */}
//       <div className="flex flex-col lg:flex-row justify-between gap-5 items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold">Pages</h1>
//           <p className="text-gray-500 mt-1">
//             Manage all website pages ({pagination?.total})
//           </p>
//         </div>

//         <div className="flex gap-3 w-full lg:w-auto">
//           <div className="relative flex-1 lg:w-80">
//             <Search
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               size={18}
//             />

//             <input
//               type="text"
//               placeholder="Search page..."
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(1);
//               }}
//               className="w-full pl-10 pr-4 py-2 border rounded-xl bg-white focus:ring-2 focus:ring-orange-500 outline-none"
//             />
//           </div>

//           <button
//             onClick={() => router.push("/admin/pages/editor/new")}
//             className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 rounded-xl"
//           >
//             <Plus size={18} />
//             Create
//           </button>
//         </div>
//       </div>

//       {/* Cards */}
//       {loading ? (
//         <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
//           {Array.from({ length: 6 }).map((_, i) => (
//             <div key={i} className="h-36 rounded-2xl bg-white animate-pulse" />
//           ))}
//         </div>
//       ) : (
//         <>
//           <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
//             {pages.map((pageItem) => (
//               <div
//                 key={pageItem._id}
//                 onClick={() =>
//                   router.push(`/admin/pages/editor/${pageItem.slug}`)
//                 }
//                 className="group bg-white rounded-2xl border p-6 shadow-sm hover:shadow-lg transition cursor-pointer"
//               >
//                 <div className="flex justify-between">
//                   <div>
//                     <h2 className="font-semibold text-xl">{pageItem.name}</h2>
//                     <p className="text-gray-500 mt-2">
//                       Manage page content & SEO
//                     </p>
//                     <div className="mt-5">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium ${
//                           pageItem.seoMeta?.isPublished
//                             ? "bg-green-100 text-green-700"
//                             : "bg-yellow-100 text-yellow-700"
//                         }`}
//                       >
//                         {pageItem.seoMeta?.isPublished ? "Published" : "Draft"}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="flex gap-2">
//                     <button
//                       onClick={(e) => openDuplicateModal(pageItem, e)}
//                       className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center hover:bg-blue-500 transition 
//                       group/btn"
//                       title="Duplicate page"
//                     >
//                       <Copy className="text-blue-600 group-hover/btn:text-white transition" size={18} />
//                     </button>
//                     <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center group-hover:bg-orange-500 
//                     transition">
//                       <Edit className="group-hover:text-white" size={18} />
//                     </div>
//                     <div onClick={(e) => openDeleteModal(pageItem.name,e)} className="h-12 w-12 rounded-xl bg-red-50 flex items-center justify-center hover:bg-red-500 hover:text-white
//                     transition">
//                       <Trash2 className="" size={18} /> 
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {pages.length === 0 && (
//             <div className="bg-white rounded-xl border p-16 text-center mt-8">
//               <h3 className="text-xl font-semibold">No Pages Found</h3>
//               <p className="text-gray-500 mt-2">Try another search.</p>
//             </div>
//           )}
//         </>
//       )}

//       {/* Pagination */}
//       {!loading && pagination.totalPages > 1 && (
//         <div className="flex flex-wrap justify-center items-center gap-2 mt-10">
//           <button
//             disabled={!pagination.hasPrevPage}
//             onClick={() => setPage((p) => p - 1)}
//             className="h-10 px-4 border rounded-lg disabled:opacity-40"
//           >
//             <ChevronLeft size={18} />
//           </button>

//           {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
//             (item) => (
//               <button
//                 key={item}
//                 onClick={() => setPage(item)}
//                 className={`h-10 w-10 rounded-lg border transition ${
//                   item === pagination.page
//                     ? "bg-orange-500 text-white border-orange-500"
//                     : "bg-white hover:bg-orange-50"
//                 }`}
//               >
//                 {item}
//               </button>
//             )
//           )}

//           <button
//             disabled={!pagination.hasNextPage}
//             onClick={() => setPage((p) => p + 1)}
//             className="h-10 px-4 border rounded-lg disabled:opacity-40"
//           >
//             <ChevronRight size={18} />
//           </button>
//         </div>
//       )}

//       {/* Duplicate Modal */}
//       {showDuplicateModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-bold">Duplicate Page</h3>
//               <button
//                 onClick={closeDuplicateModal}
//                 className="p-1 hover:bg-gray-100 rounded-lg transition"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <p className="text-gray-600 mb-4">
//               Duplicating: <span className="font-semibold">{duplicatePage?.name}</span>
//             </p>

//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   New Page Name *
//                 </label>
//                 <input
//                   type="text"
//                   value={newPageName}
//                   onChange={(e) => setNewPageName(e.target.value)}
//                   className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
//                   placeholder="Enter new page name"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   New Page Slug *
//                 </label>
//                 <input
//                   type="text"
//                   value={newPageSlug}
//                   onChange={(e) => setNewPageSlug(e.target.value.toLowerCase().replace(/\s+/g, '_'))}
//                   className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
//                   placeholder="Enter new page slug"
//                 />
//                 <p className="text-xs text-gray-500 mt-1">
//                   Slug will be used in the URL: /{newPageSlug || "page-slug"}
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-3 mt-6">
//               <button
//                 onClick={closeDuplicateModal}
//                 className="flex-1 py-2 border rounded-xl hover:bg-gray-50 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDuplicate}
//                 disabled={!newPageName.trim() || !newPageSlug.trim() || duplicating}
//                 className="flex-1 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//               >
//                 {duplicating ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                     Duplicating...
//                   </>
//                 ) : (
//                   <>
//                     <Copy size={18} />
//                     Duplicate
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Page;









