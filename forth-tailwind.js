export function TailWind() {
  return (
    <div className=" flex items-center justify-center bg-cyan-50 min-h-screen">
      <div className="rounded-3xl bg-white p-6 m-3 space-y-10 shadow-2xl md:p-30">
        <div className="flex flex-col items-center justify-center space-y-3 md:flex-row md:space-x-8 md:space-y-0 md:mb-24 md:justify-end">
          <div className="group ">
            <a href="#">Vector</a>
            <div className="mx-2 mt-2 duration-500 border-b-2 opacity-0 border-black group-hover:opacity-100"></div>
          </div>
          <div className="group ">
            <a href="#">Illustrations</a>
            <div className="mx-2 mt-2 duration-500 border-b-2 opacity-0 border-black group-hover:opacity-100"></div>
          </div>
          <div className="group ">
            <a href="#">Images</a>
            <div className="mx-2 mt-2 duration-500 border-b-2 opacity-0 border-black group-hover:opacity-100"></div>
          </div>
          <div className="group ">
            <a href="#">Icons</a>
            <div className="mx-2 mt-2 duration-500 border-b-2 opacity-0 border-black group-hover:opacity-100"></div>
          </div>
        </div>
        {/* seach continter */}
        <div className="flex flex-col justify-between space-y-5 md:flex-row md:space-y-0  md:space-x-2">
          <div className="flex justify-between border-b ">
            <input
              placeholder="search"
              className="ml-6 border-none md:w-80 placeholder:font-thin focus:outline-none"
            />
            <button>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6 "
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </button>
          </div>
          <button className=" py-3 px-14 font-normal text-lg text-white bg-black border border-black rounded-md shadow-2xl duration-200 hover:bg-white hover:text-black ">
            Upload
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="relative group">
            <img src="assets/img(1).jpg" className="w-72 " />
            <div className="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
              <div className="flex justify-between w-full ">
                <div className="font-normal ">
                  <p className="text-sm "> Abstract Painting</p>
                  <p className="text-xs ">245 likes-35 shares</p>
                </div>
                <div className="flex items-center">
                  <img src="assets/download.png" className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <img src="assets/img(2).jpg" className="w-72 " />
            <div className="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
              <div className="flex justify-between w-full ">
                <div className="font-normal ">
                  <p className="text-sm "> Abstract Painting</p>
                  <p className="text-xs ">245 likes-35 shares</p>
                </div>
                <div className="flex items-center">
                  <img src="assets/download.png" className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <img src="assets/img(3).jpg" className="w-72 " />
            <div className="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
              <div className="flex justify-between w-full ">
                <div className="font-normal ">
                  <p className="text-sm "> Abstract Painting</p>
                  <p className="text-xs ">245 likes-35 shares</p>
                </div>
                <div className="flex items-center">
                  <img src="assets/download.png" className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <img src="assets/img(4).jpg" className="w-72 " />
            <div className="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
              <div className="flex justify-between w-full ">
                <div className="font-normal ">
                  <p className="text-sm "> Abstract Painting</p>
                  <p className="text-xs ">245 likes-35 shares</p>
                </div>
                <div className="flex items-center">
                  <img src="assets/download.png" className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <img src="assets/apple.jpg" className="w-72 " />
            <div className="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
              <div className="flex justify-between w-full ">
                <div className="font-normal ">
                  <p className="text-sm "> Abstract Painting</p>
                  <p className="text-xs ">245 likes-35 shares</p>
                </div>
                <div className="flex items-center">
                  <img src="assets/download.png" className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <img src="assets/img.jpg" className="w-72 " />
            <div className="absolute bottom-0 left-0 right-0 p-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 bg-opacity-40">
              <div className="flex justify-between w-full ">
                <div className="font-normal ">
                  <p className="text-sm "> Abstract Painting</p>
                  <p className="text-xs ">245 likes-35 shares</p>
                </div>
                <div className="flex items-center">
                  <img src="assets/download.png" className="w-12 h-12" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
