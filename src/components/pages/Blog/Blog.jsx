import React from 'react';
import { FaSearch, FaUser, FaRegCalendarAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import blog1 from '../../../assets/images/blog1.webp';
import blog2 from '../../../assets/images/blog2.webp';
import blog3 from '../../../assets/images/blog3.webp';
import blog4 from '../../../assets/images/blog4.webp';
import blog5 from '../../../assets/images/blog5.webp';
import blog6 from '../../../assets/images/blog6.webp';
import blog7 from '../../../assets/images/blog-banner.webp';

const blogs = [
  { id: 1, img: blog1, title: "Street Style Stories", date: "Dec 14, 2024" },
  { id: 2, img: blog2, title: "Dressing the Dream", date: "Dec 12, 2024" },
  { id: 3, img: blog3, title: "Winter Warm Layers", date: "Dec 10, 2024" },
  { id: 4, img: blog4, title: "Vintage Comeback", date: "Dec 08, 2024" },
  { id: 5, img: blog5, title: "Urban Essentials", date: "Dec 06, 2024" },
  { id: 6, img: blog6, title: "Weekend Neutrals", date: "Dec 04, 2024" },
  { id: 7, img: blog7, title: "Holiday Glam", date: "Dec 02, 2024" },
];

function Blog() {
  return (
    <div className="container px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
      {/* Sol tərəf */}
      <div className="lg:col-span-1 space-y-8">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="w-full border px-4 py-2 rounded"
          />
          <FaSearch className="absolute top-3 right-4 text-gray-500" />
        </div>

        {/* Recent Posts */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
          {blogs.slice(0, 2).map((blog) => (
            <div key={blog.id} className="flex items-start gap-4 mb-4">
              <img src={blog.img} alt={blog.title} className="w-16 h-16 object-cover rounded" />
              <div>
                <p className="font-medium">{blog.title}</p>
                <p className="text-sm text-gray-500">{blog.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Banner */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Banner</h2>
          <img src={blog7} alt="Banner" className="w-full h-auto rounded" />
        </div>
      </div>

      {/* Sağ tərəf */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogs
          .filter(blog => blog.img !== blog7)
          .map((blog) => (
            <Link key={blog.id} to={`/blog/${blog.id}`} className="block hover:opacity-90">
              <img src={blog.img} alt={blog.title} className="w-full h-64 object-cover rounded mb-4" />
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                <span className="flex items-center gap-1">
                  <FaUser /> Jovel Patvary
                </span>
                <span className="flex items-center gap-1">
                  <FaRegCalendarAlt /> {blog.date}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{blog.title}</h3>
              <p className="text-sm text-gray-600 mt-1">
                Street style is more than just a fashion statement...
              </p>
            </Link>
        ))}
      </div>
    </div>
  );
}

export default Blog;