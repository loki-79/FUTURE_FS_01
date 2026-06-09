import React from 'react';

export interface Project2Props {
  title?: string;
  description?: string;
}

export const Project2: React.FC<Project2Props> = ({ 
  title = 'Project 2',
  description = 'A new project in the portfolio'
}) => {
  return (
    <div className="p-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      <p className="text-white text-opacity-90">{description}</p>
      <div className="mt-4 flex gap-2">
        <button className="px-4 py-2 bg-white text-purple-500 rounded font-semibold hover:bg-gray-100">
          View Project
        </button>
        <button className="px-4 py-2 border-2 border-white text-white rounded font-semibold hover:bg-white hover:bg-opacity-10">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Project2;
