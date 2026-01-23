// import { Link, useLocation } from "react-router-dom";
// import { useEffect } from "react";

// function GlobalHeader() {
//   const location = useLocation();
//   const isDarkPage = location.pathname === "/fiveg";

//   useEffect(() => {
//     if (isDarkPage) {
//       document.body.style.backgroundColor = "black";
//     } else {
//       document.body.style.backgroundColor = "white";
//     }

//     return () => {
//       document.body.style.backgroundColor = "white";
//     };
//   }, [isDarkPage]);

//   return (
//     <>
//       <div
//         className={`flex justify-between p-2.5 ${isDarkPage ? "bg-black text-white" : "bg-white text-black"}`}
//       >
//         <div className="flex">
//           <div className="flex gap-5 text-[13px] m-2.5">
//             <p className="border-b-2 border-[#7ce00b] h-[25px] cursor-pointer">
//               Անհատներ
//             </p>
//             <p className="cursor-pointer">Բիզնես</p>
//           </div>
//         </div>

//         <div className="flex gap-5 mt-2.5 text-gray-500">
//           <div className="flex gap-2.5 items-center">
//             <i className="fa-solid fa-phone"></i>
//             <p className={`${isDarkPage ? "text-white" : "text-black"}`}>
//               444 | 011 444 444
//             </p>
//           </div>
//           <div className="flex gap-2.5 items-center">
//             <i className="fa-solid fa-question border border-gray-500 rounded-full w-5 h-5 flex items-center justify-center p-0.5 text-[10px]"></i>
//             <p>Օգնություն</p>
//           </div>
//           <div className="flex items-center cursor-pointer">
//             <p className={`${isDarkPage ? "text-white" : "text-black"}`}>
//               Մուտք
//             </p>
//             <i
//               className={`fa-solid fa-angle-down ml-1 ${isDarkPage ? "text-white" : "text-black"}`}
//             ></i>
//           </div>
//           <div
//             className={`flex items-center gap-1 w-[68px] p-1 cursor-pointer transition-all duration-300 relative bottom-[3px] rounded-[10px] ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
//           >
//             <i className="fa-solid fa-globe"></i>
//             <p
//               className={`text-[14px] ${isDarkPage ? "text-white" : "text-black"}`}
//             >
//               Հայ
//             </p>
//             <i className="fa-solid fa-angle-down"></i>
//           </div>
//         </div>
//       </div>

//       <div
//         className={`flex justify-between px-2.5 items-center ${isDarkPage ? "bg-black text-white" : "bg-white text-black"}`}
//       >
//         <div className="flex items-center">
//           <div className="ml-5">
//             <img className="w-[82px] h-40" src="/logo.svg" alt="logo" />
//           </div>
//           <div className="flex gap-2.5 mt-2.5 ml-10">
//             <div
//               className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[105px] rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
//             >
//               <Link
//                 to="/forhome"
//                 className={`no-underline m-5 text-[13px] ${isDarkPage ? "text-white" : "text-black"}`}
//               >
//                 Տան համար
//               </Link>
//               <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
//             </div>

//             <div
//               className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[135px] rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
//             >
//               <Link
//                 to="/phoneconnection"
//                 className={`no-underline text-[13px] ${isDarkPage ? "text-white" : "text-black"}`}
//               >
//                 Շարժական կապ
//               </Link>
//               <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
//             </div>

//             <div
//               className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[80px] rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
//             >
//               <Link
//                 to="/roaming"
//                 className={`no-underline text-[13px] ${isDarkPage ? "text-white" : "text-black"}`}
//               >
//                 Ռոումինգ
//               </Link>
//             </div>

//             <div
//               className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-auto rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
//             >
//               <Link
//                 to="/fiveg"
//                 className={`no-underline text-[13px] whitespace-nowrap ${isDarkPage ? "text-white" : "text-black"}`}
//               >
//                 5G ցանց{" "}
//                 <span className="text-[12px] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-md ml-1">
//                   Նոր
//                 </span>
//               </Link>
//             </div>

//             <div
//               className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-auto rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
//             >
//               <Link
//                 to="/uplay"
//                 className={`no-underline text-[13px] whitespace-nowrap ${isDarkPage ? "text-white" : "text-black"}`}
//               >
//                 Uplay{" "}
//                 <span className="text-[12px] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-md ml-1">
//                   Նոր
//                 </span>
//               </Link>
//             </div>
//           </div>
//         </div>

//         <div className="flex gap-5 items-center">
//           <i className="fa-solid fa-magnifying-glass text-xl text-gray-500 cursor-pointer"></i>
//           <div className="flex items-center gap-1.5 mt-1 cursor-pointer">
//             <i className="fa-solid fa-cart-shopping"></i>
//             <p className="text-[13px]">Առցանց խանութ</p>
//           </div>
//           <div className="flex items-center gap-2 bg-[#7ce00b]/20 w-[95px] p-1.5 rounded-[10px] transition-all duration-300 cursor-pointer border-2 border-transparent hover:bg-[#7ce00b]/50 hover:border-[#84f305]">
//             <i className="fa-solid fa-wallet"></i>
//             <p className="text-[13px]">Վճարել</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default GlobalHeader;

import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

function GlobalHeader() {
  const location = useLocation();
  const isDarkPage = location.pathname === "/fiveg";

  useEffect(() => {
    if (isDarkPage) {
      document.body.style.backgroundColor = "black";
    } else {
      document.body.style.backgroundColor = "white";
    }

    return () => {
      document.body.style.backgroundColor = "white";
    };
  }, [isDarkPage]);

  return (
    <>
      <div
        className={`flex justify-between p-2.5 ${isDarkPage ? "bg-black text-white" : "bg-white text-black"}`}
      >
        <div className="flex">
          <div className="flex gap-5 text-[13px] m-2.5">
            <p className="border-b-2 border-[#7ce00b] h-[25px] cursor-pointer">
              Անհատներ
            </p>
            <p className="cursor-pointer">Բիզնես</p>
          </div>
        </div>

        <div className="flex gap-5 mt-2.5 text-gray-500">
          <div className="flex gap-2.5 items-center">
            <i className="fa-solid fa-phone"></i>
            <p className={`${isDarkPage ? "text-white" : "text-black"}`}>
              444 | 011 444 444
            </p>
          </div>
          <div className="flex gap-2.5 items-center">
            <i className="fa-solid fa-question border border-gray-500 rounded-full w-5 h-5 flex items-center justify-center p-0.5 text-[10px]"></i>
            <p>Օգնություն</p>
          </div>
          <div className="flex items-center cursor-pointer">
            <p className={`${isDarkPage ? "text-white" : "text-black"}`}>
              Մուտք
            </p>
            <i
              className={`fa-solid fa-angle-down ml-1 ${isDarkPage ? "text-white" : "text-black"}`}
            ></i>
          </div>
          <div
            className={`flex items-center gap-1 w-[68px] p-1 cursor-pointer transition-all duration-300 relative bottom-[3px] rounded-[10px] ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
          >
            <i className="fa-solid fa-globe"></i>
            <p
              className={`text-[14px] ${isDarkPage ? "text-white" : "text-black"}`}
            >
              Հայ
            </p>
            <i className="fa-solid fa-angle-down"></i>
          </div>
        </div>
      </div>

      <div
        className={`flex justify-between px-2.5 items-center ${isDarkPage ? "bg-black text-white" : "bg-white text-black"}`}
      >
        <div className="flex items-center">
          <div className="ml-5">
            <img className="w-[82px] h-[40px]" src="/logo.svg" alt="logo" />
          </div>
          <div className="flex gap-2.5 mt-2.5 ml-10">
            <Link
              to="/forhome"
              className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 rounded-md no-underline text-[13px] ${isDarkPage ? "text-white hover:bg-white/10" : "text-black hover:bg-gray-100"}`}
            >
              Տան համար
              <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
            </Link>

            <Link
              to="/phoneconnection"
              className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 rounded-md no-underline text-[13px] ${isDarkPage ? "text-white hover:bg-white/10" : "text-black hover:bg-gray-100"}`}
            >
              Շարժական կապ
              <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
            </Link>

            <Link
              to="/roaming"
              className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 rounded-md no-underline text-[13px] ${isDarkPage ? "text-white hover:bg-white/10" : "text-black hover:bg-gray-100"}`}
            >
              Ռոումինգ
            </Link>

            <Link
              to="/fiveg"
              className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 rounded-md no-underline text-[13px] whitespace-nowrap ${isDarkPage ? "text-white hover:bg-white/10" : "text-black hover:bg-gray-100"}`}
            >
              5G ցանց{" "}
              <span className="text-[12px] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-md ml-1">
                Նոր
              </span>
            </Link>

            <Link
              to="/uplay"
              className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 rounded-md no-underline text-[13px] whitespace-nowrap ${isDarkPage ? "text-white hover:bg-white/10" : "text-black hover:bg-gray-100"}`}
            >
              Uplay{" "}
              <span className="text-[12px] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-md ml-1">
                Նոր
              </span>
            </Link>
          </div>
        </div>

        <div className="flex gap-5 items-center">
          <i className="fa-solid fa-magnifying-glass text-xl text-gray-500 cursor-pointer"></i>
          <div className="flex items-center gap-1.5 mt-1 cursor-pointer">
            <i className="fa-solid fa-cart-shopping"></i>
            <p className="text-[13px]">Առցանց խանութ</p>
          </div>
          <div className="flex items-center gap-2 bg-[#7ce00b]/20 w-[95px] p-1.5 rounded-[10px] transition-all duration-300 cursor-pointer border-2 border-transparent hover:bg-[#7ce00b]/50 hover:border-[#84f305]">
            <i className="fa-solid fa-wallet"></i>
            <p className="text-[13px]">Վճարել</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default GlobalHeader;