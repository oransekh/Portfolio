import React from "react";

const Title = ({ Title, descripition }) => {
  return (
    <div>
      <h2 className="text-3xl text-center sm:text-5xl font-medium ">
        {Title}
      </h2>
      <p className="max-w-lg text-center text-gray-500 dark:text-white/75 mb-6">
        {descripition}
      </p>
    </div>
  );
};

export default Title;
