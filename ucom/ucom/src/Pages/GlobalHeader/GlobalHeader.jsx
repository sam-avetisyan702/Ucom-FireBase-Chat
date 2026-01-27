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
      <header className="flex flex-col justify-center mx-auto sticky top-0 z-[50] px-[4] sm:px-[6] lg:px-[8] w-[full]">
        <div
          className={`flex justify-between p-2.5 max-[1272px]:bg-[#f7f8f7] w-full ${isDarkPage ? "bg-black text-[white]" : "bg-white text-black"}`}
        >
          <div className="flex">
            <div className="flex gap-5 text-[13px] m-2.5">
              <p className="m-[10px] border-b-2 border-[#7ce00b] h-[25px] cursor-pointer max-[1179px]:hidden">
                Անհատներ
              </p>
              <p className="cursor-pointer m-[10px]  max-[1179px]:hidden">
                Բիզնես
              </p>
            </div>
          </div>

          <div className="flex gap-5 mt-2.5 text-gray-500 max-[1292px]:text-[13.5px] relative left-[50px] max-[1259px]:relative left-[0px]">
            <div className="flex gap-2.5 items-center m-[15px]">
              <i className="fa-solid fa-phone"></i>
              <p className={`${isDarkPage ? "text-[white]" : "text-black"}`}>
                444 | 011 444 444
              </p>
            </div>
            <div className="flex gap-2.5 items-center">
              <i className="fa-solid fa-question border border-gray-500 rounded-[100%] text-[12px] w-[30px] h-[30px] flex items-center p-[10px] justify-center p-0.5 text-[10px]"></i>
              <p className="m-[15px]">Օգնություն</p>
            </div>
            <div className="flex items-center cursor-pointer m-[15px]">
              <p className={`${isDarkPage ? "text-[white]" : "text-black"}`}>
                Մուտք
              </p>
              <i
                className={`fa-solid fa-angle-down ml-1 ${isDarkPage ? "text-[white]" : "text-black"}`}
              ></i>
            </div>
            <div
              className={`m-[15px] flex items-center gap-1 w-[68px] p-1 cursor-pointer transition-all duration-300 relative bottom-[3px] rounded-[10px] ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
            >
              <i className="fa-solid fa-globe"></i>
              <p
                className={`text-[14px] ${isDarkPage ? "text-[white]" : "text-black"}`}
              >
                Հայ
              </p>
              <i className="fa-solid fa-angle-down"></i>
            </div>
          </div>
        </div>

        <div
          className={`flex justify-between px-2.5 items-center ${isDarkPage ? "bg-black text-[white]" : "bg-white text-black"}`}
        >
          <div className="flex items-center">
            <div className="ml-5">
              <img
                className="m-[20px] w-[82px] h-40"
                src="/logo.svg"
                alt="logo"
              />
            </div>
            <div className="flex gap-2.5 mt-2.5 ml-10 max-[1179px]:hidden">
              <div
                className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[105px] rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
              >
                <Link
                  to="/forhome"
                  className={`no-underline text-[black] m-5 text-[13px] ${isDarkPage ? "text-[white]" : "text-black"}`}
                >
                  Տան համար
                </Link>
                <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
              </div>

              <div
                className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[135px] rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
              >
                <Link
                  to="/phoneconnection"
                  className={`no-underline text-[13px] text-[black] ${isDarkPage ? "text-[white]" : "text-black"}`}
                >
                  Շարժական կապ
                </Link>
                <i className="fa-solid fa-angle-down ml-1 text-[10px]"></i>
              </div>

              <div
                className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-[80px] rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
              >
                <Link
                  to="/roaming"
                  className={`no-underline text-[13px] text-[black] ${isDarkPage ? "text-[white]" : "text-black"}`}
                >
                  Ռոումինգ
                </Link>
              </div>

              <div
                className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-auto rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
              >
                <Link
                  to="/fiveg"
                  className={`no-underline text-[13px] text-[black] whitespace-nowrap ${isDarkPage ? "text-[white]" : "text-black"}`}
                >
                  5G ցանց{" "}
                  <span className="text-[12px] text-[black] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-[3px] p-[1px] ml-1">
                    Նոր
                  </span>
                </Link>
              </div>

              <div
                className={`flex items-center cursor-pointer p-1.5 transition-all duration-300 w-auto rounded-md ${isDarkPage ? "hover:bg-white/10" : "hover:bg-gray-100"}`}
              >
                <Link
                  to="/uplay"
                  className={`no-underline text-[black] m-[10px] text-[13px] whitespace-nowrap ${isDarkPage ? "text-[white]" : "text-black"}`}
                >
                  Uplay{" "}
                  <span className="text-[12px] text-[black] bg-[#7ce00b] text-black px-1.5 py-0.5 rounded-[3px] p-[1px] ml-1">
                    Նոր
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="flex gap-5 items-center max-[1292px]:relative left-[20px] max-[1259px]:relative left-[80px]">
            <i className="fa-solid fa-magnifying-glass mt-[10px] text-xl text-gray-500 cursor-pointer max-[1179px]:text-[25px]"></i>
            <div className="flex m-[15px] items-center gap-1.5 mt-1 cursor-pointer ">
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

export default GlobalHeader;