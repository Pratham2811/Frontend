import React from "react";

const ClearAll = ({ taksUpdating }) => {
  const handleClearAll = () => {
    taksUpdating();
  };

  return (
    <>
      <div className="bg-red-700 h-10 w-fit rounded-xl flex  justify-center items-center p-4  ">
        <button className="text-white" onClick={handleClearAll}>
          Clear All
        </button>
      </div>
    </>
  );
};

export default ClearAll;
