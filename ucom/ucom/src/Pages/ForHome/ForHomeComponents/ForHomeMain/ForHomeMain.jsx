function ForHomeMain() {
  return (
    <>
      <div className="mt-[50px]">
        <div className="m-[25px]">
          <h1 className="ml-5 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
            Միավորեք և խնայեք
          </h1>
          <p className="text-gray-500 text-[15px] ml-5 mt-[10px]">
            Ներկայացրեք առցանց հայտ՝ 1 տարով Unity-ի ցանկացած սակագնային պլանի
            բաժանորդագրվելու համար և <br /> ստացեք 1 ամիս անվճար ծառայություն։
          </p>
          <div className="flex gap-[10px] mx-5 my-5 h-[37px]">
            <div className="border border-[#7ce00b] w-[140px] rounded-[11px]">
              <button className="border-none bg-[#7ce00b] py-[10px] px-[10px] rounded-[10px] m-0">
                Երևան
              </button>
              <button className="border-none py-[10px] px-[10px] rounded-[10px] text-gray-500 bg-white">
                Մարզեր
              </button>
            </div>
            <div className="border border-gray-300 w-[118px] rounded-[11px]">
              <button className="border-none py-[10px] px-[10px] rounded-[10px] text-gray-500 bg-white">
                Unity
              </button>
              <button className="border-none bg-transparent py-[10px] px-[10px] rounded-[10px] m-0 text-gray-500">
                uHome
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-around flex-wrap px-4 gap-4">
        <div className="w-[313px] transition-all text-[18px] duration-300 rounded-[20px] p-[10px] hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)]">
          <div className="w-full h-[65px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[white] text-[13px] bg-[#7ce00b] rounded-t-[20px]">
            <h1 className="p-5 text-[white] pt-[20px] pl-[20px]">Unity 8000</h1>
          </div>
          <div className="mt-[20px] flex gap-[10px] m-[10px]">
            <i className="icon fa-solid fa-wifi text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Super Wi-Fi սարք
            </p>
          </div>
          <div className="flex gap-[10px] m-[10px]">
            <i className="icon fa-regular fa-house text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              200 Մբ/վ <span className="text-gray-500">տան ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[10px]">
            <i className="icon fa-solid fa-globe text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              20 ԳԲ <span className="text-gray-500">ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[10px]">
            <i className="icon fa-solid fa-phone text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              1000 <span className="text-gray-500">րոպե</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[10px]">
            <i className="icon fa-solid fa-sim-card text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              2 <span className="text-gray-500">Super Sim</span>
            </p>
          </div>
          <div className="mt-[148px]">
            <div className="flex justify-between p-[10px]">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-2xl">
                8 000 ֏
              </h1>
              <p className="text-gray-500">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="flex justify-center mt-4">
              <button className="w-[271px] h-[56px] rounded-[15px] border-none bg-[#7ce00b] text-[white] cursor-pointer transition-all duration-300 text-[17px] hover:bg-[#98ff21]">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>

        {/* Unity 10900 Card */}
        <div className="w-[313px] transition-all duration-300 rounded-[20px] p-[10px] hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)]">
          <div className="w-full h-[65px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[white] text-[13px] bg-[#7ce00b] rounded-t-[20px]">
            <h1 className="p-5 text-[white] pt-[20px] pl-[20px]">
              Unity 10900
            </h1>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-wifi text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Super Wi-Fi սարք
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-regular fa-house text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              300 Մբ/վ <span className="text-gray-500">տան ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <img
              className="w-[30px] h-[30px] position:relative; left-[100px]"
              src="public/uplay.png"
              alt=""
            />
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              200+
              <span className="text-gray-500">
                հեռուստաալիք՝ <br />
                <span className="text-[#7ce00b]">Uplay հարթակում</span>
              </span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-tv text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Անվճար <span className="text-gray-500">Smart TV box</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className=" icon fa-solid fa-globe text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Անսահմանափակ <span className="text-gray-500">ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-phone text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              2000 <span className="text-gray-500">րոպե</span>
            </p>
          </div>
          <div className="mt-[90px]">
            <div className="flex justify-between p-[10px]">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-2xl">
                10 900 ֏
              </h1>
              <p className="text-gray-500">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="flex justify-center mt-4">
              <button className="w-[271px] h-[56px] rounded-[15px] border-none bg-[#7ce00b] text-[white] cursor-pointer transition-all duration-300 text-[17px] hover:bg-[#98ff21]">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>

        {/* Unity 12500 Card */}
        <div className="w-[313px] transition-all duration-300 rounded-[20px] p-[10px] hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)]">
          <div className="w-full h-[65px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[white] text-[13px] bg-[#7ce00b] rounded-t-[20px]">
            <h1 className="p-5 text-[white] pt-[20px] pl-[20px]">Unity 12500</h1>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-wifi text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Super Wi-Fi սարք
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-regular fa-house text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              400 Մբ/վ <span className="text-gray-500">տան ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <img className="icon w-[30px] h-[30px]" src="public/uplay.png" alt="" />
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              200+
              <span className="text-gray-500">
                հեռուստաալիք՝ <br />
                <span className="text-[#7ce00b]">Uplay հարթակում</span>
              </span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-ticket text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Անվճար{" "}
              <span className="text-gray-500">
                Premium WiFi Plus սարք, Smart TV box
              </span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-globe text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Անսահմանափակ <span className="text-gray-500">ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-phone text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              3000 <span className="text-gray-500">րոպե</span>
            </p>
          </div>
          <div className="mt-[70px]">
            <div className="flex justify-between p-[10px]">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-2xl">
                12 500 ֏
              </h1>
              <p className="text-gray-500">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="flex justify-center mt-4">
              <button className="w-[271px] h-[56px] rounded-[15px] border-none bg-[#7ce00b] text-[white] cursor-pointer transition-all duration-300 text-[17px] hover:bg-[#98ff21]">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>

        {/* Unity 16000 Card */}
        <div className="w-[313px] transition-all duration-300 rounded-[20px] p-[10px] hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)]">
          <div className="w-full h-[65px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[white] text-[13px] bg-[#7ce00b] rounded-t-[20px]">
            <h1 className="p-5 text-[white] pt-[20px] pl-[20px]">Unity 16000</h1>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-wifi text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Super Wi-Fi սարք
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-regular fa-house text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              600 Մբ/վ <span className="text-gray-500">տան ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <img className="w-[30px] h-[30px]" src="public/uplay.png" alt="" />
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              200+
              <span className="text-gray-500">
                հեռուստաալիք՝ <br />
                <span className="text-[#7ce00b]">Uplay հարթակում</span>
              </span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-ticket text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Անվճար{" "}
              <span className="text-gray-500">
                Fast Sport փաթեթ, Armflix <br />
                ֆիլմադարան, Premium WiFi Plus <br />
                սարք, 2 Smart TV box
              </span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-globe text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Անսահմանափակ <span className="text-gray-500">ինտերնետ</span>
            </p>
          </div>
          <div className="flex gap-[10px] m-[15px]">
            <i className="icon fa-solid fa-phone text-[#7ce00b]"></i>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              6000 <span className="text-gray-500">րոպե</span>
            </p>
          </div>
          <div className="-mt-[0px]">
            <div className="flex justify-between p-[10px]">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-2xl">
                16 000 ֏
              </h1>
              <p className="text-gray-500">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="flex justify-center mt-4">
              <button className="w-[271px] h-[56px] rounded-[15px] border-none bg-[#7ce00b] text-[white] cursor-pointer transition-all duration-300 text-[17px] hover:bg-[#98ff21]">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="ml-[50px] mt-[100px] border-l-[7px] border-[#7ce00b] pl-4">
        <p className="text-xl">
          <b>
            Օգտվեք Unity առաջարկներից, եթե Ձեր հասցեում հասանելի է Ucom ֆիքսված
            կապը։
            <br />
            Հակառակ դեպքում՝ ընտրեք uHome առաջարկներից որևէ մեկը։
            <br />
            Ձեր բնակավայրի ֆիքսված կապի հասանելիությունը կարող եք{" "}
            <span className="text-[#7ce00b] cursor-pointer">
              <b>ստուգել այստեղ:</b>
            </span>
          </b>
        </p>
      </div>

      <div className="flex flex-wrap gap-[1px] justify-center mt-[100px] px-4">
        <div className="flex border border-black w-[647px] rounded-[20px] mb-4">
          <div className="m-[30px] gap-5">
            <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[27px]">
              <b>
                Unity ամանորյա <br /> առաջարկ
              </b>
            </h1>
            <p className="text-gray-500 text-[17px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[10px]">
              Ամանորյա տոներին ընդառաջ, 08․12․2025 - 31․ <br />
              01․2026 ժամանակահատվածում Unity <br />
              սակագնային պլանին 12 ամսով <br />
              բաժանորդագրվողները կարող են զեղչված <br />
              արժեքով ձեռք բերելսմարթֆոն և <br />
              հեռուստացույց։
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              Մանրամասն
            </button>
          </div>
          <div>
            <img
              className="w-[290px] h-[310px] overflow-hidden mt-[50px] transition-transform duration-500 ease-in-out hover:scale-110 object-cover"
              src="public/new-year-unity.png"
              alt=""
            />
          </div>
        </div>

        <div className="flex border border-black w-[647px] rounded-[20px] mb-4">
          <div className="m-[30px] gap-5">
            <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[27px]">
              <b>
                Հատուկ առաջարկ <br /> մարզերի համար
              </b>
            </h1>
            <p className="text-gray-500 text-[17px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[10px]">
              Մինչև 31/12/2025 Գորիս, Գավառ, Իջևան, Սևան, <br /> Արտաշատ, Նոր
              Հաճն, Բյուրեղավան, <br /> Աշտարակ քաղաքների և Ջրվեժ գյուղի <br />{" "}
              բաժանորդները, բաժանորդագրվելով Unity <br /> մարզային փաթեթներին 12
              ամսով, կօգտվեն <br />
              փաթեթից 3 ամիս անվճար։
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              Մանրամասն
            </button>
          </div>
          <div>
            <img
              className="w-[290px] h-[310px] overflow-hidden mt-[50px] transition-transform duration-500 ease-in-out hover:scale-110 object-cover"
              src="public/unityPack.png"
              alt=""
            />
          </div>
        </div>

        <div className="flex border border-black w-[647px] rounded-[20px] mb-4">
          <div className="m-[30px] gap-5">
            <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[27px]">
              <b>Unity ընկեր</b>
            </h1>
            <p className="text-gray-500 text-[17px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[10px]">
              Unity-ի փաթեթի բաժանո՞րդ ես: Հրավիրիր <br />
              ընկերներիդ, ընտանիքիդ անդամներին կամ <br />
              գործընկերներիդ, և ձեզնից յուրաքանչյուրը <br />
              կստանա 10 000 դրամ իր Unity հաշվին։
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              Մանրամասն
            </button>
          </div>
          <div>
            <img
              className="w-[290px] h-[310px] overflow-hidden mt-[50px] transition-transform duration-500 ease-in-out hover:scale-110 object-cover"
              src="public/hand2.png"
              alt=""
            />
          </div>
        </div>

        <div className="flex border border-black w-[647px] rounded-[20px] mb-4">
          <div className="m-[30px] gap-5">
            <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[27px]">
              <b>Premium Wi-Fi+</b>
            </h1>
            <p className="text-gray-500 text-[17px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[10px]">
              Եթե արդեն օգտվում եք Ucom-ի ֆիքսված <br /> ինտերնետ ծառայությունից
              և ցանկանում եք <br /> տան բոլոր անկյուններում ունենալ Wi-Fi-ի{" "}
              <br /> ավելի մեծ թողունակություն և հասանելիության, <br /> ապա
              ակտիվացրեք նոր Premium Wi-Fi+ <br /> ծառայությունը:
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              Մանրամասն
            </button>
          </div>
          <div>
            <img
              className="w-[290px] h-[310px] overflow-hidden mt-[50px] transition-transform duration-500 ease-in-out hover:scale-110 object-cover"
              src="public/smart-uplay.png"
              alt=""
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-[100px] px-4 items-center flex-wrap gap-8">
        <div>
          <img
            className="w-[643px] h-[376px] object-cover"
            src="public/twoSim.webp"
            alt=""
          />
        </div>
        <div className="max-w-[643px]">
          <h1 className="m-5 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-3xl">
            Unity Super SIM
          </h1>
          <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-xl m-5">
            <b>
              Եթե Դուք Unity սակագնային պլանի բաժանորդ եք, Ձեր մտերիմները <br />{" "}
              հնարավորություն ունեն ձեռք բերելու սուպեր շահավետ գնով ու շատ{" "}
              <br /> ներառումներով քարտեր։
            </b>
          </p>
          <button className="p-[20px] px-5 ml-5 rounded-[15px] bg-[#7ce00b] border-none w-[160px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] cursor-pointer transition-all duration-300 hover:bg-[#98ff21]">
            <b>Մանրամասն</b>
          </button>
        </div>
      </div>
    </>
  );
}

export default ForHomeMain;
{
  /* <div className="combineandSave">
    <div className="combineandSaveDiv">
      <h1 className="combineandSaveTitle">Միավորեք և խնայեք</h1>
      <p className="combineandSaveText">
        Ներկայացրեք առցանց հայտ՝ 1 տարով Unity-ի ցանկացած սակագնային պլանի
        բաժանորդագրվելու համար և <br /> ստացեք 1 ամիս անվճար ծառայություն։
      </p>
      <div className="buttons">
        <div className="buttons1">
          <button className="type1">Երևան</button>
          <button className="type2">Մարզեր</button>
        </div>
        <div className="buttons3">
          <button className="type2">Unity</button>
          <button className="type3">uHome</button>
        </div>
      </div>
    </div>
  </div>
  <div className="unityCards">
    <div className="unityCard">
      <div className="unityTitleDiv">
        <h1 className="unityTitle">Unity 8000</h1>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-wifi icon"></i>
        <p className="cardText">Super Wi-Fi սարք</p>
      </div>
      <div className="packTypes">
        <i class="fa-regular fa-house icon"></i>
        <p className="cardText">
          200 Մբ/վ <span className="grayText">տան ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-globe icon"></i>
        <p className="cardText">
          20 ԳԲ <span className="grayText">ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-phone icon"></i>
        <p className="cardText">
          1000 <span className="grayText">րոպե</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-sim-card icon"></i>
        <p className="cardText">
          2 <span className="grayText">Super Sim</span>
        </p>
      </div>
      <div className="cardBottomPart5">
        <div className="price1">
          <h1 className="priceText">8 000 ֏</h1>
          <p className="moreText">
            <b>Ավելին</b>
          </p>
        </div>
        <div className="joinBtnDiv">
          <button className="joinBtn">
            <b>Միանալ</b>
          </button>
        </div>
      </div>
    </div>

    <div className="unityCard">
      <div className="unityTitleDiv">
        <h1 className="unityTitle">Unity 10900</h1>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-wifi icon"></i>
        <p className="cardText">Super Wi-Fi սարք</p>
      </div>
      <div className="packTypes">
        <i class="fa-regular fa-house icon"></i>
        <p className="cardText">
          300 Մբ/վ <span className="grayText">տան ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <img className="uplayImg" src="public/uplay.png" alt="" />
        <p className="cardText">
          200+
          <span className="grayText">
            հեռուստաալիք՝ <br />
            <span className="uplayText">Uplay հարթակում</span>
          </span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-tv icon"></i>
        <p className="cardText">
          Անվճար <span className="grayText">Smart TV box</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-globe icon"></i>
        <p className="cardText">
          Անսահմանափակ <span className="grayText">ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-phone icon"></i>
        <p className="cardText">
          2000 <span className="grayText">րոպե</span>
        </p>
      </div>
      <div className="cardBottomPart6">
        <div className="price2">
          <h1 className="priceText">10 900 ֏</h1>
          <p className="moreText">
            <b>Ավելին</b>
          </p>
        </div>
        <div className="joinBtnDiv">
          <button className="joinBtn">
            <b>Միանալ</b>
          </button>
        </div>
      </div>
    </div>

    <div className="unityCard">
      <div className="unityTitleDiv">
        <h1 className="unityTitle">Unity 12500</h1>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-wifi icon"></i>
        <p className="cardText">Super Wi-Fi սարք</p>
      </div>
      <div className="packTypes">
        <i class="fa-regular fa-house icon"></i>
        <p className="cardText">
          400 Մբ/վ <span className="grayText">տան ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <img className="uplayImg" src="public/uplay.png" alt="" />
        <p className="cardText">
          200+
          <span className="grayText">
            հեռուստաալիք՝ <br />
            <span className="uplayText">Uplay հարթակում</span>
          </span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-ticket icon"></i>
        <p className="cardText">
          Անվճար{" "}
          <span className="grayText">
            Premium WiFi Plus սարք, Smart TV box
          </span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-globe icon"></i>
        <p className="cardText">
          Անսահմանափակ <span className="grayText">ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-phone icon"></i>
        <p className="cardText">
          3000 <span className="grayText">րոպե</span>
        </p>
      </div>
      <div className="cardBottomPart7">
        <div className="price3">
          <h1 className="priceText">12 500 ֏</h1>
          <p className="moreText">
            <b>Ավելին</b>
          </p>
        </div>
        <div className="joinBtnDiv">
          <button className="joinBtn">
            <b>Միանալ</b>
          </button>
        </div>
      </div>
    </div>

    <div className="unityCard">
      <div className="unityTitleDiv">
        <h1 className="unityTitle">Unity 16000</h1>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-wifi icon"></i>
        <p className="cardText">Super Wi-Fi սարք</p>
      </div>
      <div className="packTypes">
        <i class="fa-regular fa-house icon"></i>
        <p className="cardText">
          600 Մբ/վ <span className="grayText">տան ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <img className="uplayImg" src="public/uplay.png" alt="" />
        <p className="cardText">
          200+
          <span className="grayText">
            հեռուստաալիք՝ <br />
            <span className="uplayText">Uplay հարթակում</span>
          </span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-ticket icon"></i>
        <p className="cardText">
          Անվճար{" "}
          <span className="grayText">
            Fast Sport փաթեթ, Armflix <br />
            ֆիլմադարան, Premium WiFi Plus <br />
            սարք, 2 Smart TV box
          </span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-globe icon"></i>
        <p className="cardText">
          Անսահմանափակ <span className="grayText">ինտերնետ</span>
        </p>
      </div>
      <div className="packTypes">
        <i class="fa-solid fa-phone icon"></i>
        <p className="cardText">
          6000 <span className="grayText">րոպե</span>
        </p>
      </div>
      <div className="cardBottomPart8">
        <div className="price4">
          <h1 className="priceText">16 000 ֏</h1>
          <p className="moreText">
            <b>Ավելին</b>
          </p>
        </div>
        <div className="joinBtnDiv">
          <button className="joinBtn4">
            <b>Միանալ</b>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="unityAD">
    <p className="unityAdText">
      <b>
        {" "}
        Օգտվեք Unity առաջարկներից, եթե Ձեր հասցեում հասանելի է Ucom ֆիքսված
        կապը։
        <br />
        Հակառակ դեպքում՝ ընտրեք uHome առաջարկներից որևէ մեկը։
        <br />
        Ձեր բնակավայրի ֆիքսված կապի հասանելիությունը կարող եք{" "}
        <span className="adSpan">
          <b>ստուգել այստեղ:</b>
        </span>
      </b>
    </p>
  </div>
  <div className="suggestionsCards">
    <div className="suggestionsCard">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>
            Unity ամանորյա <br /> առաջարկ
          </b>
        </h1>
        <p className="suggestionsText">
          Ամանորյա տոներին ընդառաջ, 08․12․2025 - 31․ <br />
          01․2026 ժամանակահատվածում Unity <br />
          սակագնային պլանին 12 ամսով <br />
          բաժանորդագրվողները կարող են զեղչված <br />
          արժեքով ձեռք բերելսմարթֆոն և <br />
          հեռուստացույց։
        </p>
        <button className="moreDetailsBtn">Մանրամասն</button>
      </div>
      <div className="part2">
        <img className="cardImgs" src="public/new-year-unity.png" alt="" />
      </div>
    </div>
    <div className="suggestionsCard">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>
            Հատուկ առաջարկ <br /> մարզերի համար
          </b>
        </h1>
        <p className="suggestionsText">
          Մինչև 31/12/2025 Գորիս, Գավառ, Իջևան, Սևան, <br /> Արտաշատ, Նոր
          Հաճն, Բյուրեղավան, <br /> Աշտարակ քաղաքների և Ջրվեժ գյուղի <br />{" "}
          բաժանորդները, բաժանորդագրվելով Unity <br /> մարզային փաթեթներին 12
          ամսով, կօգտվեն <br />
          փաթեթից 3 ամիս անվճար։
        </p>
        <button className="moreDetailsBtn">Մանրամասն</button>
      </div>
      <div className="part2">
        <img className="cardImgs" src="public/unityPack.png" alt="" />
      </div>
    </div>
    <div className="suggestionsCard">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>Unity ընկեր</b>
        </h1>
        <p className="suggestionsText">
          Unity-ի փաթեթի բաժանո՞րդ ես: Հրավիրիր <br />
          ընկերներիդ, ընտանիքիդ անդամներին կամ <br />
          գործընկերներիդ, և ձեզնից յուրաքանչյուրը <br />
          կստանա 10 000 դրամ իր Unity հաշվին։
        </p>
        <button className="moreDetailsBtn">Մանրամասն</button>
      </div>
      <div className="part2">
        <img className="cardImgs" src="public/hand2.png" alt="" />
      </div>
    </div>
    <div className="suggestionsCard">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>Premium Wi-Fi+</b>
        </h1>
        <p className="suggestionsText">
          Եթե արդեն օգտվում եք Ucom-ի ֆիքսված <br /> ինտերնետ ծառայությունից
          և ցանկանում եք <br /> տան բոլոր անկյուններում ունենալ Wi-Fi-ի{" "}
          <br /> ավելի մեծ թողունակություն և հասանելիության, <br /> ապա
          ակտիվացրեք նոր Premium Wi-Fi+ <br /> ծառայությունը:
        </p>
        <button className="moreDetailsBtn">Մանրամասն</button>
      </div>
      <div className="part2">
        <img className="cardImgs" src="public/smart-uplay.png" alt="" />
      </div>
    </div>
  </div>
  <div className="unitySuperSim">
    <div className="simPart1">
      <img className="simImg" src="public/twoSim.webp" alt="" />
    </div>
    <div className="simPart2">
      <h1 className="simTitle">Unity Super SIM</h1>
      <p className="simText">
        <b>
          Եթե Դուք Unity սակագնային պլանի բաժանորդ եք, Ձեր մտերիմները <br />{" "}
          հնարավորություն ունեն ձեռք բերելու սուպեր շահավետ գնով ու շատ{" "}
          <br /> ներառումներով քարտեր։
        </b>
      </p>
      <button className="moreDetailsBtn2">
        <b>Մանրամասն</b>
      </button>
    </div>
  </div> */
}
