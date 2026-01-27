import React from "react";

function GlobalFooter() {
  return (
    <footer className="flex flex-wrap justify-around bg-[#f3f3f3] w-full py-[40px] px-[20px] mt-[70px] max-[1300px]:w-[1350px]">
      <div className="bg-[white] max-w-[280px] p-[20px] rounded-[20px]">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-[12px] text-gray-500 mb-1">
              Զանգերի սպասարկում 24/7
            </p>
            <span className="flex items-center gap-2 text-[black] font-bold">
              <i className="fa-solid fa-phone"></i>
              <p className="text-[16px]">011 444 444, 444</p>
            </span>
          </div>

          <div>
            <p className="text-[12px] text-gray-500 mb-1">
              Ucom ծառայությունների պայմանների և սպասարկման վերաբերյալ կարող եք
              դիմել հետևյալ էլ․ հասցեով՝
            </p>
            <span className="flex items-center gap-2 text-[black] font-bold">
              <i className="fa-regular fa-envelope"></i>
              <p className="text-[16px]">444@ucom.am</p>
            </span>
          </div>

          <div>
            <p className="text-[12px] text-gray-500 mb-1">
              Գլխամասային գրասենյակ ներկայացման ենթակա բոլոր հարցերով կարող եք
              դիմել հետևյալ էլ․ հասցեով՝
            </p>
            <span className="flex items-center gap-2 text-[black] font-bold">
              <i className="fa-regular fa-envelope"></i>
              <p className="text-[16px]">info@ucom.am</p>
            </span>
          </div>

          <div>
            <p className="text-[12px] text-gray-500 mb-1">Մենք այստեղ ենք</p>
            <span className="flex items-center gap-2 text-[black] font-bold">
              <i className="fa-solid fa-location-dot"></i>
              <p className="text-[16px]">Սպասարկման կենտրոններ</p>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-[20px] text-gray-500">
        <div className="text-[12px] leading-[2.2]">
          <b className="text-black text-[14px]">Ucom ընկերություն</b>
          <br />
          <p className="cursor-pointer hover:text-[black]">Ucom-ի մասին</p>
          <p className="cursor-pointer hover:text-[black]">
            Ucom-ի ղեկավարները
          </p>
          <p className="cursor-pointer hover:text-[black]">
            Կորպորատիվ կառավարում
          </p>
          <p className="cursor-pointer hover:text-[black]">
            Նորությունների արխիվ
          </p>
          <p className="cursor-pointer hover:text-[black]">Գնումներ</p>
          <p className="cursor-pointer hover:text-[black]">Աշխատանք</p>
          <p className="cursor-pointer hover:text-[black]">Հաշվետվություններ</p>
          <p className="cursor-pointer hover:text-[black]">
            Գործարար էթիկա և համապատասխանություն
          </p>
        </div>
      </div>
      <div className="mt-[20px] text-gray-500">
        <div className="text-[12px] leading-[2.2]">
          <b className="text-black text-[14px]">Օգնություն</b>
          <br />
          <p className="cursor-pointer hover:text-[black]">Հետադարձ կապ</p>
          <p className="cursor-pointer hover:text-[black]">
            Ucom սպասարկման կենտրոններ
          </p>
          <p className="cursor-pointer hover:text-[black]">
            Օգտակար հեռախոսահամարներ
          </p>
        </div>
      </div>
      <div className="mt-[20px] text-gray-500 max-w-[250px]">
        <div className="text-[12px] leading-[2.2]">
          <b className="text-black text-[14px]">Տեղեկատվություն</b>
          <br />
          <p className="cursor-pointer hover:text-[black]">
            Հայտարարություններ
          </p>
          <p className="cursor-pointer hover:text-[black]">
            Անհրաժեշտ փաստաթղթեր
          </p>
          <p className="cursor-pointer hover:text-[black]">
            Ընդհանուր դրույթներ և պայմաններ
          </p>
          <p className="cursor-pointer hover:text-[black]">
            Անձնական տվյալների մշակման քաղաքականություն
          </p>
          <p className="cursor-pointer hover:text-[black]">Ծածկույթ</p>
          <p className="cursor-pointer hover:text-[black]">ISO Սերտիֆիկատներ</p>
          <p className="cursor-pointer hover:text-[black]">
            Պրոֆիլակտիկ աշխատանքներ
          </p>
          <p className="cursor-pointer hover:text-[black]">Արխիվ</p>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <img
            src="/ucom.png"
            alt=""
            className="w-[45px] h-[45px] rounded-[10px]"
          />
          <p className="text-[13px] text-black leading-tight">
            <span className="font-bold">Ucom հավելված</span> <br />
            Android-ի և iOS-ի համար
          </p>
          <img src="/QR.jpg" alt="" className="w-[64px] h-[64px]" />
        </div>

        <div className="flex gap-2">
          <img
            src="/GooglePlay.svg"
            alt=""
            className="w-[120px] cursor-pointer"
          />
          <img
            src="/AppStore.svg"
            alt=""
            className="w-[120px] cursor-pointer"
          />
        </div>

        <div className="mt-2">
          <img
            src="/Icons.png"
            alt=""
            className="w-[150px] opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
          />
        </div>
      </div>
    </footer>
  );
}

export default GlobalFooter;
