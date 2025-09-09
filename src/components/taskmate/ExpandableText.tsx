import React, { useState } from "react";

export const ExpandableText = ({ text, maxLength = 100 }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const displayText = isExpanded ? text : text.slice(0, maxLength) + (text.length > maxLength ? "..." : "");

  return (
    <div>
      {text.length > maxLength ? (
        <p className="font-normal text-gray-700 dark:text-gray-400 cursor-pointer" onClick={toggleExpand}>
        {displayText}
      </p>
      ):
      <p className="font-normal text-gray-700 dark:text-gray-400">
        {displayText}
      </p>
      }
    </div>
  );
};