import assets from "../assets/assets";

const Footer = ({ theme }) => {
  return (
    <div className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20  sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40  ">
      <div className="flex justify-between lg:items-center max-lg:flex-col  gap-10">
        <div className="space-y-5 text-sm text-gray-700 dark:text-gray-400">
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            alt=""
            className="w-32 sm:w-44"
          />

          <p className="max-w-md">
            From Strategy to execution , we create innovative solutions that
            drive results.
          </p>

          <ul className="flex gap-8 text-gray-700 dark:text-gray-400">
            <li>
              <a href="#" className="hover:text-blue-500">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-blue-500">
                Services
              </a>
            </li>
            <li>
              <a href="#our-work" className="hover:text-blue-500">
                Our Work
              </a>
            </li>
            <li>
              <a href="#contact-us" className="hover:text-blue-500">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        \
        <div className="text-sm text-gray-500 dark:text-gray-400">
          <h3 className="font-semibold">Subscribe to our newsletter</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Stay updated with our latest news and offers.
          </p>

          <div className=" flex gap-2 text-sm">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none rounded dark:text-gray-300 dark:bg-gray-500"
            />

            <button className="bg-primary text-white rounded px-6">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
      <hr className="border-gray-300 dark:border-gray-600 my-6" />
      {/* {Footer bottom} */}

      <div className="flex pb-6 text-sm text-gray-500 justify-center gap-4 flex-wrap">
        
        
        
        <p> Copyright © 2023 Your Company. All rights reserved. </p>
        
        <div className="flex items-center justify-between gap-4">
            <img src={assets.facebook_icon} alt="" className="w-5 inline-block mx-2 cursor-pointer" />
            <img src={assets.twitter_icon} alt="" className="w-5 inline-block mx-2 cursor-pointer" />
            <img src={assets.linkedin_icon} alt="" className="w-5 inline-block mx-2 cursor-pointer" />
            <img src={assets.instagram_icon} alt="" className="w-5 inline-block mx-2 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
