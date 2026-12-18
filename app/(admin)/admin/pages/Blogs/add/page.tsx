"use client";

import React, { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Plus,
  Save,
  Edit,
  ChevronLeft,
  Trash2,
  ChevronDown,
  ChevronUp,
  X,
  GripVertical, // Added for drag handle
} from "lucide-react";
import { getBlogCategory, getBlogBySlug } from "@/app/services/api";
import { useRouter, useSearchParams } from "next/navigation";
import { pageData } from "@/app/lib/pageData";
import { slugify } from "@/app/lib/slug";
import axiosInstance from "@/app/lib/axios";
import { getBlogCategories } from "@/app/lib/blog-categories";

const CKEditorComponent = dynamic(
  () => import("../../../components/ckEditor"),
  {
    ssr: false,
    loading: () => (
      <div className="p-4 border rounded-lg bg-gray-50">Loading editor...</div>
    ),
  },
);

interface FAQ {
  question: string;
  answer: string;
}

interface Banner {
  title: string;
  subtitle: string;
  url: string;
  buttontext: string;
}

interface Option {
  value: string;
  label: string;
  type: string;
}

interface BlogDetail {
  content_heading: string;
  content_data: string;
  faq: FAQ[];
  Image: string;
  Banner: Banner[];
  question: string;
  options: Option[];
  answer: string;
  value: string;
  label: string;
  type: string;
  title: string;
  subtitle: string;
  url: string;
  buttontext: string;
  order: number; // ADDED: For sorting and persistence
}

interface BlogForm {
  title: string;
  slug: string;
  category: string;
  categories: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  isPublished: boolean;
  publishedDate?: string;
  blog_details: BlogDetail[];
  author?: string;
  authslug?: string;
}

const createFAQ = (): FAQ => ({
  question: "",
  answer: "",
});

const createBanner = (): Banner => ({
  title: "",
  subtitle: "",
  url: "",
  buttontext: "",
});

const createOption = (): Option => ({
  value: "",
  label: "",
  type: "",
});

const createBlogDetail = (order: number): BlogDetail => ({
  content_heading: "",
  content_data: "",
  faq: [],
  Image: "",
  Banner: [],
  question: "",
  options: [],
  answer: "",
  value: "",
  label: "",
  type: "text",
  title: "",
  subtitle: "",
  url: "",
  buttontext: "",
  order: order, // ADDED: Initialize with order
});

const defaultForm: BlogForm = {
  title: "",
  slug: "",
  category: "",
  categories: [],
  image: "",
  imageAlt: "",
  tags: [],
  metaTitle: "",
  metaDescription: "",
  isPublished: true,
  publishedDate: "",
  blog_details: [],
  author: "",
  authslug: "",
};

const BlogFormContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editSlug = searchParams.get("slug");

  const [values, setValues] = useState<BlogForm>(defaultForm);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeDetail, setActiveDetail] = useState<number | null>(0);
  const [activeSection, setActiveSection] = useState<string | null>("basic-info");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authors, setAuthors] = useState<any[]>([]);
  const [blogId,setBlogId] = useState(null)
  
  // Drag and Drop State
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const formData = pageData.blogdetails;

  // Fetch authors
  const fetchAuthors = async () => {
    try {
      const res = await axiosInstance.get('/admin/auther');
      setAuthors(res?.data.data || []);
    } catch (error) {
      console.error("Failed to fetch authors:", error);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  useEffect(() => {
    fetchData();
  }, [editSlug]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const catRes = await getBlogCategory();
      setCategories(catRes?.data || []);

      if (editSlug) {
        const blogData = await getBlogBySlug(editSlug);
        setBlogId(blogData._id)
       

        if (blogData) {
          // Normalize and ensure order exists
          const normalizedDetails = Array.isArray(blogData.blog_details)
            ? blogData.blog_details.map((d: any, idx: number) => ({
                ...normalizeBlogDetail(d),
                // Fallback order if missing from DB
                order: d.order !== undefined ? d.order : idx 
              }))
              // Sort by order initially to ensure correct display
              .sort((a: BlogDetail, b: BlogDetail) => a.order - b.order)
            : [];

          setValues({
            title: blogData.title || "",
            slug: blogData.slug || "",
            category: getBlogCategories(blogData)[0] || "",
            categories: getBlogCategories(blogData),
            tags: Array.isArray(blogData.tags) ? blogData.tags : [],
            image: blogData.image || "",
            imageAlt: blogData.imageAlt || "",
            metaTitle: blogData.metaTitle || "",
            metaDescription: blogData.metaDescription || "",
            isPublished:
              blogData.isPublished === false || blogData.isPublished === "false"
                ? false
                : true,
            publishedDate: blogData.publishedDate || "",
            blog_details: normalizedDetails,
            author: blogData.author || "",
            authslug: blogData.authslug || "",
          });
        }
      }
    } catch (error) {
      console.error("Error fetching blog data:", error);
    } finally {
      setLoading(false);
    }
  };

  const normalizeBlogDetail = (detail: any): BlogDetail => {
    return {
      content_heading: detail?.content_heading || "",
      content_data: detail?.content_data || "",
      faq: Array.isArray(detail?.faq)
        ? detail.faq.map((item: any) => ({
            question: item?.question || "",
            answer: item?.answer || "",
          }))
        : [],
      Image: detail?.Image || "",
      Banner: Array.isArray(detail?.Banner)
        ? detail.Banner.map((item: any) => ({
            title: item?.title || "",
            subtitle: item?.subtitle || "",
            url: item?.url || "",
            buttontext: item?.buttontext || "",
          }))
        : [],
      question: detail?.question || "",
      options: Array.isArray(detail?.options)
        ? detail.options.map((item: any) => ({
            value: item?.value || "",
            label: item?.label || "",
            type: item?.type || "",
          }))
        : [],
      answer: detail?.answer || "",
      value: detail?.value || "",
      label: detail?.label || "",
      type: detail?.type || "text",
      title: detail?.title || "",
      subtitle: detail?.subtitle || "",
      url: detail?.url || "",
      buttontext: detail?.buttontext || "",
      order: detail?.order || 0,
    };
  };

  const updateRootField = (
    field: keyof BlogForm,
    value: string | boolean | string[],
  ) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const updateDetailField = (
    detailIndex: number,
    field: keyof BlogDetail,
    value: any,
  ) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        [field]: value,
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  // --- DRAG AND DROP LOGIC START ---
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // Make the drag image slightly transparent
    if (e.target instanceof HTMLElement) {
      e.dataTransfer.setDragImage(e.target, 0, 0);
    }
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault(); // Necessary to allow dropping
    if (draggedIndex === null || draggedIndex === index) return;

    // Optional: Add visual feedback class here if desired
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      return;
    }

    setValues((prev) => {
      const newDetails = [...prev.blog_details];
      const [removed] = newDetails.splice(draggedIndex, 1);
      newDetails.splice(dropIndex, 0, removed);

      // Update order property based on new position
      const reorderedDetails = newDetails.map((detail, idx) => ({
        ...detail,
        order: idx,
      }));

      return {
        ...prev,
        blog_details: reorderedDetails,
      };
    });

    // Move the active accordion to follow the dragged item
    setActiveDetail(dropIndex);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };
  // --- DRAG AND DROP LOGIC END ---

  // Image upload for root image
  const uploadRootImage = async (file: File) => {
    try {
      setLoading(true);
      const data = new FormData();
      data.append("file", file);

      const response = await fetch("/api/admin/uploadimg", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok || !result?.url) {
        throw new Error(result?.error || "Image upload failed");
      }

      updateRootField("image", result.url);
      return result.url;
    } catch (error: any) {
      console.error("Image upload error:", error);
      alert(error?.message || "Image upload failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleRootImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadRootImage(file);
  };

  const removeRootImage = () => {
    updateRootField("image", "");
  };

  // Image upload for detail images
  const saveFile = async (
    e: React.ChangeEvent<HTMLInputElement>,
    detailIndex: number,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);
      const data = new FormData();
      data.append("file", file);

      const response = await fetch("/api/admin/uploadimg", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok || !result?.url) {
        throw new Error(result?.error || "Image upload failed");
      }

      updateDetailField(detailIndex, "Image", result.url);
    } catch (error: any) {
      console.error("Image upload error:", error);
      alert(error?.message || "Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const addBlogDetail = () => {
    setValues((prev) => ({
      ...prev,
      blog_details: [
        ...prev.blog_details, 
        createBlogDetail(prev.blog_details.length)
      ],
    }));
    setActiveDetail(values.blog_details.length);
  };

  const removeBlogDetail = (index: number) => {
    setValues((prev) => {
      const newDetails = prev.blog_details.filter((_, i) => i !== index);
      // Re-calculate orders after deletion
      const reordered = newDetails.map((d, i) => ({ ...d, order: i }));
      
      return {
        ...prev,
        blog_details: reordered,
      };
    });
    
    // Adjust active detail if needed
    if (activeDetail === index) setActiveDetail(null);
    else if (activeDetail && activeDetail > index) setActiveDetail(activeDetail - 1);
  };

  const addFAQ = (detailIndex: number) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        faq: [...(details[detailIndex]?.faq || []), createFAQ()],
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const removeFAQ = (detailIndex: number, faqIndex: number) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        faq: details[detailIndex].faq.filter((_, index) => index !== faqIndex),
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const updateFAQ = (
    detailIndex: number,
    faqIndex: number,
    field: keyof FAQ,
    value: string,
  ) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      const faq = [...details[detailIndex].faq];
      faq[faqIndex] = {
        ...faq[faqIndex],
        [field]: value,
      };
      details[detailIndex] = {
        ...details[detailIndex],
        faq,
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const addBanner = (detailIndex: number) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        Banner: [...(details[detailIndex]?.Banner || []), createBanner()],
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const removeBanner = (detailIndex: number, bannerIndex: number) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        Banner: details[detailIndex].Banner.filter(
          (_, index) => index !== bannerIndex,
        ),
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const updateBanner = (
    detailIndex: number,
    bannerIndex: number,
    field: keyof Banner,
    value: string,
  ) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      const banners = [...details[detailIndex].Banner];
      banners[bannerIndex] = {
        ...banners[bannerIndex],
        [field]: value,
      };
      details[detailIndex] = {
        ...details[detailIndex],
        Banner: banners,
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const addOption = (detailIndex: number) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        options: [...(details[detailIndex]?.options || []), createOption()],
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const removeOption = (detailIndex: number, optionIndex: number) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      details[detailIndex] = {
        ...details[detailIndex],
        options: details[detailIndex].options.filter(
          (_, index) => index !== optionIndex,
        ),
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const updateOption = (
    detailIndex: number,
    optionIndex: number,
    field: keyof Option,
    value: string,
  ) => {
    setValues((prev) => {
      const details = [...prev.blog_details];
      const options = [...details[detailIndex].options];
      options[optionIndex] = {
        ...options[optionIndex],
        [field]: value,
      };
      details[detailIndex] = {
        ...details[detailIndex],
        options,
      };
      return {
        ...prev,
        blog_details: details,
      };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!values.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!values.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    if (!values.categories.length) {
      newErrors.category = "Choose at least one category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!validateForm()) {
      const firstErrorField = document.querySelector('.border-red-500');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    try {
      setLoading(true);

      // IMPORTANT: Sort blog_details by order before submitting
      // This guarantees the backend receives them in the correct sequence
      const sortedDetails = [...values.blog_details].sort((a, b) => a.order - b.order);

      const payload: BlogForm = {
        title: values.title.trim(),
        slug: values.slug.trim(),
        category: values.category,
        categories: values.categories,
        tags: values.tags,
        image: values.image,
        imageAlt: values.imageAlt.trim(),
        metaTitle: values.metaTitle.trim(),
        metaDescription: values.metaDescription.trim(),
        isPublished: Boolean(values.isPublished),
        publishedDate: values.publishedDate || "",
        blog_details: sortedDetails,
        author: values.author || "",
        authslug: values.authslug || "",
      };

      const url = blogId
        ? `/api/admin/blogs/${blogId}`
        : "/api/admin/blogs";

      const method = editSlug ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(
          responseData?.error ||
            responseData?.message ||
            `Failed to ${editSlug ? "update" : "create"} blog`,
        );
      }

      alert(`Blog ${editSlug ? "updated" : "created"} successfully!`);
      router.push("/admin/pages/Blogs");
    } catch (error: any) {
      console.error(`Error ${editSlug ? "updating" : "creating"} blog:`, error);
      alert(
        error?.message || `Error ${editSlug ? "updating" : "creating"} blog`,
      );
    } finally {
      setLoading(false);
    }
  };

 

  const inputClass =
    "w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all";

  const inputErrorClass = (field: string) =>
    errors[field] ? "border-red-500 focus:ring-red-500" : "";

  // Dynamic field renderer based on pageData configuration
  const renderField = (field: any, sectionName: string, customValue?: any, customOnChange?: (value: any) => void) => {
    const value = customValue !== undefined ? customValue : (values as any)[field.name] || "";
    const onChange = customOnChange || ((val: any) => updateRootField(field.name, val));

    // Handle author field with dropdown
    if (field.name === "author") {
      const selectedAuthorSlug = values.authslug || 
        authors.find((author: any) => author.name === value)?.slug || "";

      return (
        <select
          value={selectedAuthorSlug}
          className={`${inputClass} ${inputErrorClass(field.name)}`}
          onChange={(e) => {
            const selectedAuthor = authors.find(
              (author: any) => author.slug === e.target.value
            );
            updateRootField("author", selectedAuthor?.name || "");
            updateRootField("authslug", selectedAuthor?.slug || "");
          }}
        >
          <option value="">Select Author</option>
          {authors.map((author: any) => (
            <option key={author.slug} value={author.slug}>
              {author.name}
            </option>
          ))}
        </select>
      );
    }

    // The legacy primary category is kept in sync with the selected list.
    if (field.name === "category") {
      return (
        <div className={`rounded-xl border bg-white p-3 ${errors.category ? "border-red-500" : "border-gray-300"}`}>
          <p className="mb-3 text-xs text-gray-500">Select one or more categories. The first selected category is the primary category.</p>
          <div className="grid max-h-44 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
            {[
              ...categories,
              ...values.categories
                .filter((name) => !categories.some((cat: any) => cat.name === name))
                .map((name) => ({ _id: `saved-${name}`, name })),
            ].map((cat: any) => {
              const checked = values.categories.includes(cat.name);
              return (
                <label key={cat._id} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${checked ? "border-orange-300 bg-orange-50 text-orange-800" : "border-gray-200 hover:bg-gray-50"}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      setValues((prev) => {
                        const next = prev.categories.includes(cat.name)
                          ? prev.categories.filter((name) => name !== cat.name)
                          : [...prev.categories, cat.name];
                        return { ...prev, categories: next, category: next[0] || "" };
                      });
                      if (errors.category) setErrors((prev) => ({ ...prev, category: "" }));
                    }}
                    className="accent-[#F36D45]"
                  />
                  <span>{cat.name}</span>
                </label>
              );
            })}
          </div>
          {categories.length === 0 && <p className="text-sm text-gray-500">No categories yet. Add one in Blog Categories first.</p>}
        </div>
      );
    }

    // Handle tags field
    if (field.name === "tags") {
      return (
        <input
          type="text"
          value={Array.isArray(value) ? value.join(", ") : value}
          className={`${inputClass} ${inputErrorClass(field.name)}`}
          onChange={(e) => {
            const arr = e.target.value.split(",").map(s => s.trim()).filter(s => s);
            updateRootField(field.name, arr);
          }}
          placeholder={field.placeholder}
        />
      );
    }

    // Handle image upload (file type)
    if (field.type === "file") {
      return (
        <div className="space-y-3">
          <input
            type="file"
            accept={field.accept}
            onChange={handleRootImageUpload}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
          />
          {value && (
            <div className="relative inline-block">
              <img
                src={value}
                alt={values.imageAlt.trim() || values.title || field.label}
                className="h-32 w-auto rounded-lg border object-cover"
              />
              <button
                type="button"
                onClick={removeRootImage}
                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      );
    }

    // Handle select dropdown
    if (field.type === "select") {
      return (
        <select
          value={String(value)}
          className={`${inputClass} ${inputErrorClass(field.name)}`}
          onChange={(e) => {
            const val = e.target.value;
            // Convert to boolean for isPublished
            if (field.name === "isPublished") {
              updateRootField(field.name, val === "true");
            } else {
              updateRootField(field.name, val);
            }
          }}
        >
          <option value="">Select {field.label}</option>
          {field.option?.map((opt: any, i: number) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    }

    // Handle textarea
    if (field.type === "textarea") {
      return (
        <textarea
          value={value}
          className={`${inputClass} ${inputErrorClass(field.name)}`}
          rows={4}
          onChange={(e) => updateRootField(field.name, e.target.value)}
          placeholder={field.placeholder}
        />
      );
    }

    // Handle date
    if (field.type === "date") {
      return (
        <input
          type="date"
          value={value}
          className={`${inputClass} ${inputErrorClass(field.name)}`}
          onChange={(e) => updateRootField(field.name, e.target.value)}
        />
      );
    }

    // Handle editor
    if (field.type === "editor") {
      return (
        <CKEditorComponent
          value={value}
          onChange={(data: string) => updateRootField(field.name, data)}
        />
      );
    }

    // Default text input
    return (
      <input
        type={field.type || "text"}
        value={value}
        className={`${inputClass} ${inputErrorClass(field.name)} `}
        onChange={(e) => {
          const val = e.target.value;
          updateRootField(field.name, val);
          // Auto-generate slug if title changes and not editing
          if (field.name === "title" && !editSlug) {
            updateRootField("slug", slugify(val));
          }
        }}
        placeholder={field.placeholder}
      />
    );
  };

  // Render section fields from pageData
  const renderSectionFields = (section: any) => {
    return section.fields.map((field: any, index: number) => (
      <div key={index}>
        <label className="block text-sm font-medium mb-2">
          {field.label}
          {field.required && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        {renderField(field, section.name)}
        {errors[field.name] && (
          <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>
        )}
      </div>
    ));
  };

  // Check if a section has a field with error
  const sectionHasError = (sectionName: string) => {
    const section = formData.sections.find((s: any) => s.name === sectionName);
    if (!section) return false;
    return section.fields.some((field: any) => errors[field.name]);
  };

  if (!formData) return <div className="p-8 text-center">Loading form data...</div>;

  return (
    <div className="max-w-7xl w-full mx-auto p-4 sm:p-6 bg-gray-100 min-h-screen">
      <div className="bg-white rounded-2xl shadow-lg">
        <div className="border-b px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => router.push("/admin/pages/Blogs")}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <ChevronLeft size={24} />
              </button>

              <div>
                <h1 className="text-2xl font-bold">
                  {editSlug ? `Edit ${formData.name}` : `Create New ${formData.name}`}
                </h1>
                <p className="text-gray-600 mt-1">{formData.description}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={loading}
              className="bg-orange-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              <Save size={18} />
              {loading ? "Saving..." : editSlug ? "Update Blog" : "Save Blog"}
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          
          {formData.sections.map((section: any, idx: number) => {
            
            if (section.type === "repeater") {
              return (
                <div key={idx} className="bg-white rounded-2xl shadow-sm border">
                  <div
                    onClick={() =>
                      setActiveSection(
                        activeSection === section.name ? null : section.name,
                      )
                    }
                    className="flex justify-between items-center p-5 cursor-pointer hover:bg-gray-50 rounded-2xl transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-gray-800">{section.label}</span>
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded">
                        {values.blog_details.length} items
                      </span>
                      {sectionHasError(section.name) && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">
                          Has errors
                        </span>
                      )}
                    </div>
                    {activeSection === section.name ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>

                  {activeSection === section.name && (
                    <div className="border-t p-5 space-y-5">
                      {/* Blog Details Repeater */}
                      {values.blog_details.length === 0 && (
                        <div className="text-center py-10 border border-dashed rounded-xl text-gray-500">
                          No blog detail sections added.
                        </div>
                      )}

                      {values.blog_details.map((detail, detailIndex) => (
                        <div
                          key={`detail-${detail.order}-${detailIndex}`} // Use order + index for stable key during sort
                          draggable
                          onDragStart={(e) => handleDragStart(e, detailIndex)}
                          onDragOver={(e) => handleDragOver(e, detailIndex)}
                          onDrop={(e) => handleDrop(e, detailIndex)}
                          onDragEnd={handleDragEnd}
                          className={`border rounded-2xl bg-gray-50 overflow-hidden transition-all duration-200 ${
                            draggedIndex === detailIndex 
                              ? "opacity-50 scale-[0.98] shadow-lg ring-2 ring-orange-300 border-orange-300 border-dashed" 
                              : "hover:shadow-md"
                          }`}
                        >
                          <div
                            className="flex justify-between items-center p-4 bg-white border-b cursor-pointer"
                            onClick={() =>
                              setActiveDetail(
                                activeDetail === detailIndex ? null : detailIndex,
                              )
                            }
                          >
                            <div className="flex items-center gap-3">
                              {/* Drag Handle */}
                              <div 
                                className="cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-orange-600 transition-colors"
                                title="Drag to reorder"
                              >
                                <GripVertical size={20} />
                              </div>

                              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-semibold select-none">
                                {detailIndex + 1}
                              </div>
                              <div>
                                <h3 className="font-semibold select-none">
                                  {detail.content_heading ||
                                    `Blog Detail ${detailIndex + 1}`}
                                </h3>
                                <p className="text-xs text-gray-500 select-none">
                                  Mixed content section • Order: {detail.order}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeBlogDetail(detailIndex);
                                }}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                title="Remove Section"
                              >
                                <Trash2 size={18} />
                              </button>
                              {activeDetail === detailIndex ? (
                                <ChevronUp size={20} className="text-gray-500" />
                              ) : (
                                <ChevronDown size={20} className="text-gray-500" />
                              )}
                            </div>
                          </div>

                          {activeDetail === detailIndex && (
                            <div className="p-5 space-y-6">
                              {/* Render blog detail fields from pageData */}
                              {section.fields.map((field: any, fieldIdx: number) => {
                                // Handle nested repeaters (faq, Banner, options)
                                if (field.type === "repeater") {
                                  return (
                                    <div key={fieldIdx} className="bg-white p-5 rounded-xl border">
                                      <div className="flex justify-between items-center mb-4">
                                        <h4 className="font-semibold">{field.label}</h4>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            if (field.name === "faq") addFAQ(detailIndex);
                                            else if (field.name === "Banner") addBanner(detailIndex);
                                            else if (field.name === "options") addOption(detailIndex);
                                          }}
                                          className="flex items-center gap-2 text-orange-600 font-medium hover:text-orange-700 transition"
                                        >
                                          <Plus size={16} />
                                          Add {field.label}
                                        </button>
                                      </div>

                                      <div className="space-y-4">
                                        {(detail as any)[field.name]?.map((item: any, itemIndex: number) => (
                                          <div
                                            key={itemIndex}
                                            className="p-4 border rounded-xl bg-gray-50 relative group"
                                          >
                                            <button
                                              type="button"
                                              onClick={() => {
                                                if (field.name === "faq") removeFAQ(detailIndex, itemIndex);
                                                else if (field.name === "Banner") removeBanner(detailIndex, itemIndex);
                                                else if (field.name === "options") removeOption(detailIndex, itemIndex);
                                              }}
                                              className="absolute top-2 right-2 p-2 text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                              <Trash2 size={16} />
                                            </button>

                                            <div className={`grid grid-cols-1 md:grid-cols-${field.fields.length > 2 ? 3 : 2} gap-4 pr-10`}>
                                              {field.fields.map((subField: any, subIdx: number) => {
                                                const subValue = (item as any)[subField.name] || "";

                                                if (subField.type === "editor") {
                                                  return (
                                                    <div key={subIdx} className={subIdx === 0 ? "md:col-span-2" : ""}>
                                                      <label className="block text-sm font-medium mb-2">
                                                        {subField.label}
                                                      </label>
                                                      <CKEditorComponent
                                                        value={subValue}
                                                        onChange={(data: string) => {
                                                          if (field.name === "faq") {
                                                            updateFAQ(detailIndex, itemIndex, subField.name as keyof FAQ, data);
                                                          } else if (field.name === "Banner") {
                                                            updateBanner(detailIndex, itemIndex, subField.name as keyof Banner, data);
                                                          }
                                                        }}
                                                      />
                                                    </div>
                                                  );
                                                }

                                                if (subField.type === "textarea") {
                                                  return (
                                                    <div key={subIdx}>
                                                      <label className="block text-sm font-medium mb-2">
                                                        {subField.label}
                                                      </label>
                                                      <textarea
                                                        value={subValue}
                                                        className={inputClass}
                                                        rows={3}
                                                        onChange={(e) => {
                                                          if (field.name === "faq") {
                                                            updateFAQ(detailIndex, itemIndex, subField.name as keyof FAQ, e.target.value);
                                                          }
                                                        }}
                                                      />
                                                    </div>
                                                  );
                                                }

                                                if (subField.type === "select") {
                                                  return (
                                                    <div key={subIdx}>
                                                      <label className="block text-sm font-medium mb-2">
                                                        {subField.label}
                                                      </label>
                                                      <select
                                                        value={subValue}
                                                        className={inputClass}
                                                        onChange={(e) => {
                                                          if (field.name === "options") {
                                                            updateOption(detailIndex, itemIndex, subField.name as keyof Option, e.target.value);
                                                          }
                                                        }}
                                                      >
                                                        <option value="">Select Type</option>
                                                        {subField.option?.map((opt: any, i: number) => (
                                                          <option key={i} value={opt}>{opt}</option>
                                                        ))}
                                                      </select>
                                                    </div>
                                                  );
                                                }

                                                return (
                                                  <div key={subIdx}>
                                                    <label className="block text-sm font-medium mb-2">
                                                      {subField.label}
                                                    </label>
                                                    <input
                                                      type="text"
                                                      value={subValue}
                                                      className={inputClass}
                                                      onChange={(e) => {
                                                        if (field.name === "faq") {
                                                          updateFAQ(detailIndex, itemIndex, subField.name as keyof FAQ, e.target.value);
                                                        } else if (field.name === "Banner") {
                                                          updateBanner(detailIndex, itemIndex, subField.name as keyof Banner, e.target.value);
                                                        } else if (field.name === "options") {
                                                          updateOption(detailIndex, itemIndex, subField.name as keyof Option, e.target.value);
                                                        }
                                                      }}
                                                    />
                                                  </div>
                                                );
                                              })}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                }

                                // Handle file upload for detail
                                if (field.type === "file") {
                                  return (
                                    <div key={fieldIdx} className="bg-white p-5 rounded-xl border">
                                      <h4 className="font-semibold mb-4">Image</h4>
                                      <div className="space-y-3">
                                        <input
                                          type="file"
                                          accept={field.accept}
                                          onChange={(e) => saveFile(e, detailIndex)}
                                          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                                        />
                                        {detail.Image && (
                                          <div className="mt-3">
                                            <img
                                              src={detail.Image}
                                              alt="Blog"
                                              className="h-32 w-auto rounded-lg border object-cover"
                                            />
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  );
                                }

                                // Regular field for blog detail
                                return (
                                  <div key={fieldIdx}>
                                    <label className="block text-sm font-medium mb-2">
                                      {field.label}
                                      {field.required && (
                                        <span className="text-red-500 ml-1">*</span>
                                      )}
                                    </label>
                                    {field.type === "editor" ? (
                                      <CKEditorComponent
                                        value={(detail as any)[field.name] || ""}
                                        onChange={(data: string) =>
                                          updateDetailField(detailIndex, field.name, data)
                                        }
                                      />
                                    ) : field.type === "textarea" ? (
                                      <textarea
                                        value={(detail as any)[field.name] || ""}
                                        className={inputClass}
                                        rows={4}
                                        onChange={(e) =>
                                          updateDetailField(detailIndex, field.name, e.target.value)
                                        }
                                        placeholder={field.placeholder}
                                      />
                                    ) : field.type === "select" ? (
                                      <select
                                        value={(detail as any)[field.name] || ""}
                                        className={inputClass}
                                        onChange={(e) =>
                                          updateDetailField(detailIndex, field.name, e.target.value)
                                        }
                                      >
                                        <option value="">Select {field.label}</option>
                                        {field.option?.map((opt: any, i: number) => (
                                          <option key={i} value={opt}>{opt}</option>
                                        ))}
                                      </select>
                                    ) : (
                                      <input
                                        type={field.type || "text"}
                                        value={(detail as any)[field.name] || ""}
                                        className={inputClass}
                                        onChange={(e) =>
                                          updateDetailField(detailIndex, field.name, e.target.value)
                                        }
                                        placeholder={field.placeholder}
                                      />
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addBlogDetail}
                        className="w-full py-4 border-2 border-dashed border-orange-300 rounded-xl text-orange-600 hover:bg-orange-50 flex items-center justify-center gap-2 font-medium transition"
                      >
                        <Plus size={20} />
                        Add Blog Detail Section
                      </button>
                    </div>
                  )}
                </div>
              );
            }

            // Regular section (basic-info)
            return (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border">
                <div
                  onClick={() =>
                    setActiveSection(
                      activeSection === section.name ? null : section.name,
                    )
                  }
                  className="flex justify-between items-center p-5 cursor-pointer hover:bg-gray-50 rounded-2xl transition"
                >
                  <div>
                    <span className="font-semibold text-gray-800">{section.label}</span>
                    {section.require && (
                      <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">
                        Required
                      </span>
                    )}
                    {sectionHasError(section.name) && (
                      <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">
                        Has errors
                      </span>
                    )}
                  </div>
                  {activeSection === section.name ? (
                    <ChevronUp size={20} className="text-gray-500" />
                  ) : (
                    <ChevronDown size={20} className="text-gray-500" />
                  )}
                </div>

                {activeSection === section.name && (
                  <div className="border-t p-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {renderSectionFields(section)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.push("/admin/pages/Blogs")}
              className="px-6 py-3 border rounded-xl hover:bg-gray-50 transition"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={loading}
              className="bg-orange-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-orange-700 disabled:opacity-50 transition-colors"
            >
              <Save size={18} />
              {loading ? "Saving..." : editSlug ? "Update Blog" : "Save Blog"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function BlogForm() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading form...</div>}>
      <BlogFormContent />
    </Suspense>
  );
}
