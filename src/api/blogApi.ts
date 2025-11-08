import api from "./api";

export type BlogType = {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  status?: string;
  images?: { imageUrl: string }[];
  createdAt: string;
};

export type BlogResponse = {
  data: {
    blogs: BlogType[];
  };
};

export type BlogDetailResponse = {
  data: {
    blog: BlogType;
  };
};

/**
 * Fetch all blogs with pagination
 */
export const fetchBlogs = async (params?: {
  page?: number;
  limit?: number;
  publishedOnly?: boolean;
}): Promise<BlogType[]> => {
  try {
    const { page = 1, limit = 50, publishedOnly = false } = params || {};
    const res = await api.get<BlogResponse>(
      `/api/blogs?page=${page}&limit=${limit}&publishedOnly=${publishedOnly}`
    );
    return res.data.data.blogs ?? [];
  } catch (err) {
    console.error("Error fetching blogs:", err);
    throw err;
  }
};

/**
 * Fetch a single blog by ID
 */
export const fetchBlogById = async (id: string): Promise<BlogType> => {
  try {
    const res = await api.get<BlogDetailResponse>(`/api/blogs/${id}`);
    return res.data.data.blog;
  } catch (err) {
    console.error("Error fetching blog:", err);
    throw err;
  }
};

