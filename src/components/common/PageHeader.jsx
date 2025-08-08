import React from 'react';
import { Link } from 'react-router-dom';

function PageHeader({ title, path }) {
  return (
    <section className="p-[40px] bg-[#f6f6f6] mb-5">
      <div className="container">
        <nav className="text-[16px] text-center">
          <h1 className="font-bold text-[30px]">{title}</h1>
          <Link to="/" className="hover:underline">Home</Link> / 
          <Link to={path} className="ml-1 text-gray-600 hover:underline">{title}</Link>
        </nav>
      </div>
    </section>
  );
}

export default PageHeader;