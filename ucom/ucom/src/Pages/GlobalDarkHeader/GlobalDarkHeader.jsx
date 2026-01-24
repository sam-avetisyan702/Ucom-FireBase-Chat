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
      {/* Top Header */}
      <div className="flex justify-between p-[10px]">
        <div>
          <div className="flex gap-5 text-[13px] m-[10px]">
            <p className="text-[#ffffff] border-b-2 border-[#7ce00b] h-[25px]">
              Անհատներ
            </p>
            <p className="text-[#ffffff]">Բիզնես</p>
          </div>
        </div>
        <div className="flex gap-5 mt-[10px]">
          <div className="flex gap-[10px]">
            <i className="fa-solid fa-phone pt-1 text-[white]"></i>
            <p className="text-[#ffffff]">444 | 011 444 444</p>
          </div>
          <div className="flex gap-[10px] ml-[10px] text-gray-500">
            <i className="fa-solid fa-question border border-gray-500 rounded-full w-[30px] h-[30px] text-[gray] p-[2px] pt-[3px]"></i>
            <p className="text-[gray] mr-[20px]">Օգնություն</p>
          </div>
          <div className="text-[gray] flex">
            <p>Մուտք</p>
            <i className="fa-solid fa-angle-down text-gray-400 mt-[5px]"></i>
          </div>
          <div className="flex text-gray-500 gap-[5px] w-[75px] p-[5px] cursor-pointer transition-all duration-300 hover:bg-[rgb(47,47,47)] hover:rounded-[10px]">
            <i className="fa-solid fa-globe text-[white]"></i>
            <p className="text-[white] relative bottom-[5px]">Հայ</p>
            <i className="fa-solid fa-angle-down text-[white]"></i>
          </div>
        </div>
      </div>

      {/* Bottom Header */}
      <div className="flex justify-between pl-[10px] pr-[10px]">
        <div className="flex w-[1000px]">
          <div>
            <img className="w-[82px] h-10 ml-5" src="/logo.svg" alt="logo" />
          </div>
          <div className="flex gap-[10px] mt-[10px] ml-10">
            <div className="flex w-[107px] h-[30px] cursor-pointer p-[5px] transition-all duration-300 w-[95px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
              <Link
                to="/forhome"
                className="list-none no-underline text-[white] text-[13px]"
              >
                Տան համար
              </Link>
              <i className="fa-solid fa-angle-down text-[gray] mt-[2px] "></i>
            </div>
            <div className="flex w-[137px] cursor-pointer p-[5px] transition-all duration-300 w-[128px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
              <Link
                to="/phoneconnection"
                className="list-none no-underline text-[white] text-[13px]"
              >
                Շարժական կապ
              </Link>
              <i className="fa-solid fa-angle-down text-[gray] mt-[2px]"></i>
            </div>
            <div className="flex cursor-pointer w-[70px] p-[5px] transition-all duration-300 w-[60px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
              <Link
                to="/roaming"
                className="list-none no-underline text-[white] text-[13px]"
              >
                Ռոումինգ
              </Link>
            </div>
            <div className="flex cursor-pointer  p-[5px] transition-all duration-300 w-[100px] h-[25px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
              <a
                href="#"
                className="list-none no-underline text-[white] text-[13px]"
              >
                5G ցանց{" "}
                <span className="text-xs bg-[#7ce00b] px-[3px] py-[3px] rounded-[5px] text-black">
                  Նոր
                </span>
              </a>
            </div>

            <div className="flex cursor-pointer p-[5px] transition-all duration-300 w-[80px] h-[25px] rounded-[5px] hover:bg-[rgb(47,47,47)]">
              <Link
                to="/uplay"
                className="list-none no-underline text-[white] text-[13px]"
              >
                Uplay{" "}
                <span className="text-xs bg-[#7ce00b] px-[3px] py-[3px] rounded-[5px] text-black">
                  Նոր
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex gap-5">
          <i className="fa-solid fa-magnifying-glass mt-[10px] text-xl text-[gray] text-[25px] relative bottom-[5px] m-[10px]"></i>
          <div className="flex mt-[5px] hover:text-[white]">
            <i className="fa-solid fa-cart-shopping mt-[5px] text-[#7ce00b]"></i>
            <p className="text-[13px] mt-[5px] text-[gray]">Առցանց խանութ</p>
          </div>
          <div className="flex ml-[20px] mt-[5px] bg-[white] w-20 h-[25px] p-[10px] h-[30px] rounded-[10px] transition-all duration-300 cursor-pointer border-2 border-[rgba(124,224,11,0.2)] hover:bg-[#7ce00b] hover:border-[#84f305]">
            <i className="fa-solid fa-wallet relative bottom-[2px]"></i>
            <p className="text-[13px] relative bottom-[5px]">Վճարել</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default GlobalDarkHeader;
