import mongoose, { Schema, Document } from "mongoose";

export interface IBlog extends Document {
  title: string;
  Subtitle: string;
  slug: string;
  category: string;
  categories: string[];
  tags: string[];
  image: string;
  imageAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
  publishedDate?: Date;
  isPublished: boolean;
  blog_details: any;
  author: string;
  comments: any;
  count: any;
  authslug: string;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    categories: {
      type: [String],
      default: [],
    },

    tags: {
      type: [String],
      default: [],
    },

    metaTitle: {
      type: String,
      default: "",
      trim: true,
    },

    metaDescription: {
      type: String,
      default: "",
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    imageAlt: {
      type: String,
      default: "",
      trim: true,
      maxlength: 160,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },

    count: {
      type: String,
      default: 1000,
    },

    author: {
      type: String,
      default: "Admin",
      trim: true,
    },
    authslug: String,
    publishedDate: {
      type: Date,
      default: Date.now,
    },
    blog_details: {
      type: [Schema.Types.Mixed],
      default: [],
    },
    comments: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.BlogDetail ||
  mongoose.model<IBlog>("BlogDetail", BlogSchema);

// import mongoose, { Schema, Document } from "mongoose";

// // Comment Interface
// interface IComment {
//   name: string;
//   // email: string;
//   message: string;
//   createdAt?: Date;
// }

// // Blog Interface
// export interface IBlogDetail extends Document {
//   title: string;
//   slug: string;
//   content: string;
//   excerpt?: string;
//   image: string;
//   category: string;
//   count ?: string;
//   tags: string[];
//   author: string;
//   authslug : string;
//   publishedDate: Date;
//   comments: IComment[];
//   isPublished: boolean;
//   metaTitle?: string;
//   metaDescription?: string;
// }

// const CommentSchema = new Schema<IComment>(
//   {
//     name: { type: String, required: true, trim: true },
//     message: { type: String, required: true, trim: true },
//   },
//   { timestamps: true }
// );

// const BlogSchema = new Schema<IBlogDetail>(
//   {
//     title: { type: String, required: true, trim: true },

//     slug: {
//       type: String,
//       required: true,
//       unique: true,
//       index: true,
//       trim: true,
//     },

//     content: { type: String, required: true },

//     excerpt: { type: String, trim: true },

//     image: {
//       type: String,
//       default: "/image/Blogdetaile-img.jpg",
//     },

//     count : {
//       type: String, default : 1000
//     },

//     category: { type: String, required: true, trim: true },

//     tags: {
//       type: [String],
//       default: [],
//     },

//     author: {
//       type: String,
//       default: "Admin",
//       trim: true,
//     },
//     authslug: String,

//     publishedDate: {
//       type: Date,
//       default: Date.now,
//     },

//     isPublished: {
//       type: Boolean,
//       default: true,
//     },

//     comments: {
//       type: [CommentSchema],
//       default: [],
//     },

//     // SEO
//     metaTitle: { type: String, trim: true },
//     metaDescription: { type: String, trim: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.models.BlogDetail ||
//   mongoose.model<IBlogDetail>("BlogDetail", BlogSchema);
