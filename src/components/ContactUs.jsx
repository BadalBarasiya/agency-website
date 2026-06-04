// import React from 'react'

import { useState } from "react";
import assets from "../assets/assets";
import Title from "./Title";
import toast from "react-hot-toast";

const ContactUs = () => {
    const [result, setResult] = useState("");
    console.log(result);
  const onSubmit = async (event) => {

   event.preventDefault();
    
   setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "4a6f73d7-b84e-4240-8a71-1e2de85d99ee");

    try{
const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      toast.error("Error Submitting Form");
      console.log("Error", data);
      setResult(data.message);
    }
    }
    catch(error)
    {toast.error( error.message || "Error Submitting Form");
    setResult("Error Submitting Form");
    }

    
  };
  return (
    <div
      id="contact-us"
      className="flex flex-col items-center justify-center gap-7 px-4 sm:px-12 lg:px-24  xl:px-40 pt-30 text-gray-800 dark:text-white"
    >
      <Title
        title=" Reach out to us "
        desc="Have questions or want to work together?"
      />
      <form
        onSubmit={onSubmit}
        className="grid sm:grid-cols-2  gap-3 sm:gap-5 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium">Your Name</p>

          <div className=" flex pl-3  rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 outline-none text-sm "
              required
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium"> Email Id</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.email_icon} alt="" />
            <input
              type="text"
              placeholder="Your Email"
              className="w-full p-3 outline-none text-sm "
              required
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea
            rows={8}
            placeholder="Your Message"
            className="w-full p-3 outline-none text-sm rounded-lg border border-gray-300 dark:border-gray-600"
            required
          />
        </div>

        <button
          type="submit"
          className="w-max flex gap-2 bg-primary text-white  text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all"
        >
          Submit
          <img src={assets.arrow_icon} className="w-4" />
        </button>
      </form>
    </div>
  );
};

export default ContactUs;
