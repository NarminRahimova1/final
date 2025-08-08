import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaUser, FaRegCalendarAlt, FaRegCommentDots, FaFacebookF, FaTwitter, FaPinterestP } from 'react-icons/fa';

import blog1 from '../../../assets/images/blog1.webp';
import blog2 from '../../../assets/images/blog2.webp';
import blog3 from '../../../assets/images/blog3.webp';
import blog4 from '../../../assets/images/blog4.webp';
import blog5 from '../../../assets/images/blog5.webp';
import blog6 from '../../../assets/images/blog6.webp';
import blog7 from '../../../assets/images/blog-banner.webp';

const blogs = [
  { id: 1, img: blog1, title: "Street Style Stories Unfold", date: "Dec 14, 2024" },
  { id: 2, img: blog2, title: "Dressing the Dream", date: "Dec 12, 2024" },
  { id: 3, img: blog3, title: "Winter Warm Layers", date: "Dec 10, 2024" },
  { id: 4, img: blog4, title: "Vintage Comeback", date: "Dec 08, 2024" },
  { id: 5, img: blog5, title: "Urban Essentials", date: "Dec 06, 2024" },
  { id: 6, img: blog6, title: "Weekend Neutrals", date: "Dec 04, 2024" },
  { id: 7, img: blog7, title: "Holiday Glam", date: "Dec 02, 2024" },
];

function BlogDetails() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) {
    return <div className="container py-10 text-center">Blog tapılmadı</div>;
  }

  return (
    <div className="container px-4 py-10 max-w-4xl mx-auto">
      <img src={blog.img} alt={blog.title} className="w-full h-[400px] object-cover rounded mb-6" />

      <h1 className="text-3xl md:text-4xl font-bold uppercase mb-4">{blog.title}</h1>

      <div className="flex flex-wrap items-center gap-6 text-gray-600 text-sm mb-6 border-b pb-4">
        <span className="flex items-center gap-2"><FaUser /> Jowel Patwary</span>
        <span className="flex items-center gap-2"><FaRegCalendarAlt /> {blog.date}</span>
        <span className="flex items-center gap-2"><FaRegCommentDots /> 6 Comments</span>
      </div>

      <p className="text-gray-700 mb-6">
        Burada {blog.title} haqqında mətn olacaq. İstəsən bu hissəni hər blog üçün ayrıca yazıya çevirə bilərsən.
      </p>

      <div className="flex items-center gap-4 border-y py-4 mb-8">
        <button className="flex items-center gap-2"><FaFacebookF /> Facebook</button>
        <button className="flex items-center gap-2"><FaTwitter /> Twitter</button>
        <button className="flex items-center gap-2"><FaPinterestP /> Pin it</button>
      </div>

      <div className="flex items-center gap-2 text-gray-600 hover:text-black transition">
        <span className="text-xl">←</span>
        <Link to="/blog" className="font-medium">Back to Blog</Link>
      </div>
    </div>
  );
}

export default BlogDetails;