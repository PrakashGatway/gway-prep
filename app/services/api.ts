






import axiosInstance from "../lib/axios";

export const createStudent = async (data: any) => {
    const res = await axiosInstance.post("/admin/student", data);
    return res.data;
};

export const getStudent = async (
    query = "",
    page = 1,
    limit = 10,
    sort: "createdAtDesc" | "createdAtAsc" | "" = "",
    filters: { course?: string; type?: string; createdFrom?: string; createdTo?: string; publicOnly?: boolean } = {},
) => {
    const params = new URLSearchParams({ query, page: String(page), limit: String(limit) });
    if (sort) params.set("sort", sort);
    if (filters.course) params.set("course", filters.course);
    if (filters.type) params.set("type", filters.type);
    if (filters.createdFrom) params.set("createdFrom", filters.createdFrom);
    if (filters.createdTo) params.set("createdTo", filters.createdTo);
    if (filters.publicOnly) params.set("publicOnly", "1");
    const res = await axiosInstance.get(
        `/admin/student?${params.toString()}`
    );
    return res.data;
};

export const getPublicStudents = (query = "", page = 1, limit = 10) =>
    getStudent(query, page, limit, "", { publicOnly: true });

export const getStudentFilterOptions = async () => {
    const res = await axiosInstance.get("/admin/student?filterOptions=1");
    return res.data as { courses: string[]; types: string[] };
};

export const getStudentBySlug = async (slug: string) => {
    const res = await axiosInstance.get(
        `/admin/student?slug=${encodeURIComponent(slug)}`
    );
    return res.data?.data || null;
};

export const deleteStudent = async (id: string) => {
    const res = await axiosInstance.delete(`/admin/student?id=${encodeURIComponent(id)}`);
    return res.data;
};

export const createBlogCategory = async (data: any) => {
    const res = await axiosInstance.post("/admin/bloginfo", data);
    return res.data;
};

export const getBlogCategory = async () => {
    const res = await axiosInstance.get("/admin/bloginfo");
    return res.data;
};

export const deleteBlogCategory = async (id: string) => {
    const res = await axiosInstance.delete(`/admin/bloginfo?id=${encodeURIComponent(id)}`);
    return res.data;
};



export const getPageInfo = async (id: string) => {
    
  if (!id || id === 'undefined') {
    console.error("❌ getPageInfo aborted: 'id' parameter is missing or undefined.");
    return [];
  }

  
  try {
    const targetUrl = `/admin/pageInfo/${encodeURIComponent(id)}?isPublished=true`;
    console.log(`📡 Fetching API: ${targetUrl}`); // Debug the exact endpoint
    
    const res = await axiosInstance.get(targetUrl);
    // console.log(res, 'res data');
    return res?.data?.data || [];
  } catch (err) {
    console.error("API Fetch Error:", err);
    return [];
  }
};




export const getPages = async ( limit : any ) => {

    // console.log(limit,'joijoijioji')
    const res = await axiosInstance.get(`/admin/pageInfo?limit=${limit}`);
    return res.data.data;
};

export const uploadImage = async (data: FormData) => {
    const response = await fetch("/api/admin/uploadimg", {
        method: "POST",
        body: data,
        credentials: "include",
    });
    return response.json();
};

export const logoutAdmin = async () => {
    const response = await fetch("/api/admin/auth/logout", {
        method: "POST",
    });
    return response.json();
};

export const loginAdmin = async (form: any) => {
    const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
    });
    return response.json();
};

export const getBlogs = async (page = 1, limit = 10, search = "", category = "", status = "") => {
    const res = await axiosInstance.get(`/admin/blogs?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}&isPublished=${status || "all"}`);
    return res.data;
};

export const deleteBlog = async (slug: string) => {
    const res = await axiosInstance.delete(`/admin/blogs/${encodeURIComponent(slug)}`);
    return res.data;
};

export const getBlogBySlug = async (slug: string) => {
    const res = await axiosInstance.get(`/admin/blogs/${encodeURIComponent(slug)}?includeDraft=true`);
    return res.data.data;
};

