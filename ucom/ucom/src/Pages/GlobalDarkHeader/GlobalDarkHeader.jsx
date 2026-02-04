// import { Link } from "react-router-dom";
// import { useEffect } from "react";

// function GlobalDarkHeader() {
//   useEffect(() => {
//     if (window.location.pathname === "/fiveg") {
//       document.body.style.backgroundColor = "#232623";
//     } else {
//       document.body.style.backgroundColor = "white";
//     }

//     return () => {
//       document.body.style.backgroundColor = "white";
//     };
//   }, []);

//   return (
//     <>
//       <div className="flex justify-between p-[10px]">
//         <div>
//           <div className="flex gap-5 text-[13px] m-[10px]">
//             <p className="text-[#ffffff] border-b-2 border-[#7ce00b] h-[25px]">
//               Անհատներ
//             </p>
//             <p className="text-[#ffffff]">Բիզնես</p>
//           </div>
//         </div>
//         <div className="flex gap-5 mt-[10px]">
//           <div className="flex gap-[10px]">
//             <i className="fa-solid fa-phone pt-1 text-[white]"></i>
//             <p className="text-[#ffffff]">444 | 011 444 444</p>
//           </div>
//           <div className="flex gap-[10px] ml-[10px] text-gray-500">
//             <i className="fa-solid fa-question border border-gray-500 rounded-full w-[30px] h-[30px] text-[gray] p-[2px] pt-[3px]"></i>
//             <p className="text-[gray] mr-[20px]">Օգնություն</p>
//           </div>
//           <div className="text-[gray] flex">
//             <p>Մուտք</p>
//             <i className="fa-solid fa-angle-down text-gray-400 mt-[5px]"></i>
//           </div>
//           <div className="flex text-gray-500 gap-[5px] w-[75px] p-[5px] cursor-pointer transition-all duration-300 hover:bg-[rgb(47,47,47)] hover:rounded-[10px]">
//             <i className="fa-solid fa-globe text-[white]"></i>
//             <p className="text-[white] relative bottom-[5px]">Հայ</p>
//             <i className="fa-solid fa-angle-down text-[white]"></i>
//           </div>
//         </div>
//       </div>
//       <div className="flex justify-between pl-[10px] pr-[10px]">
//         <div className="flex w-[1000px]">
//           <div>
//             <img className="w-[82px] h-10 ml-5" src="/logo.svg" alt="logo" />
//           </div>
//           <div className="flex gap-[10px] mt-[10px] ml-10">
//             <div className="flex w-[107px] h-[30px] cursor-pointer p-[5px] transition-all duration-300 w-[95px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
//               <Link
//                 to="/forhome"
//                 className="list-none no-underline text-[white] text-[13px]"
//               >
//                 Տան համար
//               </Link>
//               <i className="fa-solid fa-angle-down text-[gray] mt-[2px] "></i>
//             </div>
//             <div className="flex w-[137px] cursor-pointer p-[5px] transition-all duration-300 w-[128px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
//               <Link
//                 to="/phoneconnection"
//                 className="list-none no-underline text-[white] text-[13px]"
//               >
//                 Շարժական կապ
//               </Link>
//               <i className="fa-solid fa-angle-down text-[gray] mt-[2px]"></i>
//             </div>
//             <div className="flex cursor-pointer w-[70px] p-[5px] transition-all duration-300 w-[60px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
//               <Link
//                 to="/roaming"
//                 className="list-none no-underline text-[white] text-[13px]"
//               >
//                 Ռոումինգ
//               </Link>
//             </div>
//             <div className="flex cursor-pointer  p-[5px] transition-all duration-300 w-[100px] h-[25px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
//               <a
//                 href="#"
//                 className="list-none no-underline text-[white] text-[13px]"
//               >
//                 5G ցանց{" "}
//                 <span className="text-xs bg-[#7ce00b] px-[3px] py-[3px] rounded-[5px] text-black">
//                   Նոր
//                 </span>
//               </a>
//             </div>

//             <div className="flex cursor-pointer p-[5px] transition-all duration-300 w-[80px] h-[25px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
//               <Link
//                 to="/uplay"
//                 className="list-none no-underline text-[white] text-[13px]"
//               >
//                 Uplay{" "}
//                 <span className="text-xs bg-[#7ce00b] px-[3px] py-[3px] rounded-[5px] text-black">
//                   Նոր
//                 </span>
//               </Link>
//             </div>
//           </div>
//         </div>
//         <div className="flex gap-5">
//           <i className="fa-solid fa-magnifying-glass mt-[10px] text-xl text-[gray] text-[25px] relative bottom-[5px] m-[10px]"></i>
//           <div className="flex mt-[5px] hover:text-[white]">
//             <i className="fa-solid fa-cart-shopping mt-[5px] text-[#7ce00b]"></i>
//             <p className="text-[13px] mt-[5px] text-[gray]">Առցանց խանութ</p>
//           </div>
//           <div className="flex ml-[20px] mt-[5px] bg-[white] w-20 h-[25px] p-[10px] h-[30px] rounded-[10px] transition-all duration-300 cursor-pointer border-2 border-[rgba(124,224,11,0.2)] hover:bg-[#7ce00b] hover:border-[#84f305]">
//             <i className="fa-solid fa-wallet relative bottom-[2px]"></i>
//             <p className="text-[13px] relative bottom-[5px]">Վճարել</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default GlobalDarkHeader;
import { Link } from "react-router-dom";
import { useEffect } from "react";

function GlobalDarkHeader() {
  useEffect(() => {
    if (window.location.pathname === "/fiveg") {
      document.body.style.backgroundColor = "#232623";
    } else {
      document.body.style.backgroundColor = "white";
    }

    return () => {
      document.body.style.backgroundColor = "white";
    };
  }, []);

  return (
    <>
      <header className="flex justify-center flex-col alight-center sticky top-0 z-[50] max-[1322px]:justify-center max-[1286px]:ml-[20p] max-[1249px]:ml-[50px]">
        <div className="flex justify-between ml-[20px] p-2.5 w-[full] bg-black text-[white]">
          <div className="flex">
            <div className="flex gap-5 text-[13px] m-2.5">
              <p className="m-[10px] border-b-2 border-[#7ce00b] h-[25px] cursor-pointer max-[1179px]:hidden">
                Անհատներ
              </p>
              <p className="cursor-pointer m-[10px] max-[1179px]:hidden">
                Բիզնես
              </p>
            </div>
          </div>

          <div className="flex gap-5 mt-2.5 text-gray-500">
            <div className="flex gap-2.5 items-center m-[15px]">
              <i className="fa-solid fa-phone"></i>
              <p className="text-[white]">444 | 011 444 444</p>
            </div>
            <div className="flex gap-2.5 items-center">
              <i className="fa-solid fa-question border border-gray-500 rounded-[100%] text-[12px] w-[30px] h-[30px] flex items-center p-[10px] justify-center p-0.5 text-[10px]"></i>
              <p className="m-[15px]">Օգնություն</p>
            </div>
            <div className="flex items-center cursor-pointer m-[15px]">
              <p className="text-[white]">Մուտք</p>
              <i className="fa-solid fa-angle-down ml-1 text-[white]"></i>
            </div>
            <div className="m-[15px] flex items-center gap-1 w-[68px] p-1 cursor-pointer transition-all duration-300 relative bottom-[3px] rounded-[10px] hover:bg-white/10">
              <i className="fa-solid fa-globe"></i>
              <p className="text-[14px] text-[white]">Հայ</p>
              <i className="fa-solid fa-angle-down"></i>
            </div>
          </div>
        </div>

        <div className="flex justify-between px-2.5 items-center w-full max-w-[1400px] mx-auto bg-black text-[white]">
          <div className="flex items-center">
            <div className="ml-5">
              <img
                className="m-[20px] w-[82px] h-40"
                src="/logo.svg"
                alt="logo"
              />
            </div>
            <div className="flex gap-2.5 mt-2.5 ml-10 max-[1179px]:hidden">
              <div className="flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[105px] rounded-md hover:bg-white/10">
                <Link
                  to="/forhome"
                  className="no-underline text-[white] m-5 text-[13px]"
                >
                  Տան համար
                </Link>
                <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
              </div>

              <div className="flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[135px] rounded-md hover:bg-white/10">
                <Link
                  to="/phoneconnection"
                  className="no-underline text-[13px] text-[white]"
                >
                  Շարժական կապ
                </Link>
                <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
              </div>

              <div className="flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[80px] rounded-md hover:bg-white/10">
                <Link
                  to="/roaming"
                  className="no-underline text-[13px] text-[white]"
                >
                  Ռոումինգ
                </Link>
              </div>

              <div className="flex items-center cursor-pointer p-1.5 transition-all duration-300 w-auto rounded-md hover:bg-white/10">
                <Link
                  to="/fiveg"
                  className="no-underline text-[13px] text-[white] whitespace-nowrap"
                >
                  5G ցանց{" "}
                  <span className="text-[12px] text-[black] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-[3px] p-[1px] ml-1">
                    Նոր
                  </span>
                </Link>
              </div>

              <div className="flex items-center cursor-pointer p-1.5 transition-all duration-300 w-auto rounded-md hover:bg-white/10">
                <Link
                  to="/uplay"
                  className="no-underline text-[white] m-[10px] text-[13px] whitespace-nowrap"
                >
                  Uplay{" "}
                  <span className="text-[12px] text-[black] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-[3px] p-[1px] ml-1">
                    Նոր
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="flex gap-5 items-center overflow-x-hidden">
            <i className="fa-solid fa-magnifying-glass mt-[10px] text-xl text-gray-500 cursor-pointer max-[1179px]:text-[25px]"></i>
            <div className="flex m-[15px] items-center gap-1.5 mt-1 cursor-pointer">
              <i className="fa-solid fa-cart-shopping max-[1179px]:text-[25px] max-[574px]:text-[20px]"></i>
              <p className="text-[13px] max-[1179px]:text-[25px] max-[574px]:w-[100px]">Առցանց խանութ</p>
            </div>
            <div className="flex items-center p-[10px] bg-[#7ce00b]/20 p-1.5 rounded-[10px] transition-all duration-300 cursor-pointer border-2 border-transparent hover:bg-[#7ce00b]/50 hover:border-[#84f305]">
              <i className="fa-solid fa-wallet max-[1179px]:text-[25px]"></i>
              <p className="text-[13px] max-[1179px]:text-[17px] max-[574px]:hidden">Վճարել</p>
            </div>
            <i className="fa-solid fa-bars hidden max-[1179px]:block text-[25px]"></i>
          </div>
        </div>
      </header>
    </>
  );
}

export default GlobalDarkHeader;