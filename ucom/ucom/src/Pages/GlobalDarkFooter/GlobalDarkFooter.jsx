function GlobalDarkFooter() {
  return (
    <>
      <footer className="flex bg-[#232623] w-[99.2%] p-[5px] text-[white]">
        <div className="flex-1 p-4 bg-[#2e2e2e] h-[350px] p-[20px] rounded-[20px] text-[20px] mt-[50px]">
          <div className="mt-[30px]">
            <div>
              <p className="text-[12px] opacity-80">Զանգերի սպասարկում 24/7</p>
              <span className="flex items-center gap-2 mt-1">
                <i className="fa-solid fa-phone text-[#00b200]"></i>
                <p className="text-[14px] font-medium">011 444 444, 444</p>
              </span>
            </div>

            <div>
              <p className="text-[12px] opacity-80">
                Ucom ծառայությունների պայմանների և <br />
                սպասարկման վերաբերյալ կարող եք դիմել <br />
                հետևյալ էլ․ հասցեով՝
              </p>
              <span className="flex items-center gap-2 mt-1">
                <i className="fa-regular fa-envelope text-[#00b200]"></i>
                <p className="text-[14px] font-medium">444@ucom.am</p>
              </span>
            </div>

            <div>
              <p className="text-[12px] opacity-80">
                Գլխամասային գրասենյակ ներկայացման <br />
                ենթակա բոլոր հարցերով կարող եք դիմել <br />
                հետևյալ էլ․ հասցեով՝
              </p>
              <span className="flex items-center gap-2 mt-1">
                <i className="fa-regular fa-envelope text-[#00b200]"></i>
                <p className="text-[14px] font-medium">info@ucom.am</p>
              </span>
            </div>

            <div>
              <p className="text-[12px] opacity-80">Մենք այստեղ ենք</p>
              <span className="flex items-center gap-2 mt-1">
                <i className="fa-solid fa-location-dot text-[#00b200]"></i>
                <p className="text-[14px] font-medium">Սպասարկման կենտրոններ</p>
              </span>
            </div>
          </div>
        </div>

        {/* Մաս 2: Ucom ընկերություն */}
        <div className="flex mt-[50px] ml-[10px]">
          <div className="text-[10px] relative left-[50px] leading-relaxed">
            <p>
              <b>Ucom ընկերություն</b> <br />
              <br />
              Ucom-ի մասին <br />
              <br />
              Ucom-ի ղեկավարները <br />
              <br />
              Կորպորատիվ կառավարում <br />
              <br />
              Նորությունների արխիվ <br />
              <br />
              Գնումներ <br />
              <br />
              Աշխատանք <br />
              <br />
              Հաշվետվություններ <br />
              <br />
              Գործարար էթիկա և համապատասխանություն
            </p>
          </div>
        </div>

        {/* Մաս 3: Օգնություն */}
        <div className="flex mt-[50px] ml-4">
          <div className="text-[10px] leading-relaxed">
            <p>
              <b>Օգնություն</b> <br />
              <br />
              Հետադարձ կապ <br />
              <br />
              Ucom սպասարկման կենտրոններ <br />
              <br />
              Օգտակար հեռախոսահամարներ
            </p>
          </div>
        </div>

        {/* Մաս 4: Տեղեկատվություն */}
        <div className="flex mt-[50px] ml-[10px]">
          <div className="text-[10px] leading-[1.8]">
            <p>
              <b>Տեղեկատվություն</b> <br />
              <br />
              Հայտարարություններ <br />
              <br />
              Անհրաժեշտ փաստաթղթեր <br />
              <br />
              Ընդհանուր դրույթներ և պայմաններ <br />
              <br />
              Անձնական տվյալների մշակման քաղաքականություն <br />
              <br />
              Ծածկույթ <br />
              <br />
              ISO 9001 Սերտիֆիկատ <br />
              <br />
              ISO 27001 Սերտիֆիկատ <br />
              <br />
              ISO 37001 Սերտիֆիկատ <br />
              <br />
              ISO 37301 Սերտիֆիկատ <br />
              <br />
              Պրոֆիլակտիկ աշխատանքներ <br />
              <br />
              Պաշտպանություն խարդախություններից <br />
              <br />
              Արխիվ
            </p>
          </div>
        </div>

        {/* Մաս 5: Հավելվածներ և Իկոններ */}
        <div className="mt-[30px] ml-[100px]">
          <div className="flex flex-col gap-5">
            <div className="flex gap-[10px] items-center">
              <img
                src="/ucom.png"
                alt="Ucom"
                className="w-[40px] h-[40px] rounded-[10px]"
              />
              <p className="text-[white] text-[12px]">
                <b>Ucom հավելված</b> <br />
                Android-ի և iOS-ի համար
              </p>
              <img src="/QR.jpg" alt="QR" className="w-[50px] h-[50px]" />
            </div>

            <div className="flex gap-2">
              <img src="/GooglePlay.svg" alt="Google Play" className="h-8" />
              <img src="/AppStore.svg" alt="App Store" className="h-8" />
            </div>

            <div className="mt-4">
              <img src="/blackIcon.png" alt="Icon" className="ml-[100px]" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default GlobalDarkFooter;
