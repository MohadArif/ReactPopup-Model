import React from "react";

function Model({ onClose }) {
  return (
    <div
      className="fixed inset-0 bg-opacity-50 bg-transparent flex flex-col justify-center items-center gap-3"
      onClick={onClose}
    >
      <i
        class="ri-close-large-line text-2xl cursor-pointer"
        onClick={onClose}
      ></i>
      <div className="w-[400px] h-[400px] bg-white shadow-lg flex flex-col justify-center items-center rounded-2xl ">
        <h1 className="text-2xl text-center my-3 font-bold">Model</h1>
        <div className="rounded-[50px] bg-green-400 w-[100px] h-[100px] flex justify-center items-center text-white">
          <i class="ri-check-line text-5xl font-bold"></i>
        </div>
      </div>
    </div>
  );
}

export default Model;
