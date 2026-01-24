function RoamingMain() {
  return (
    <>
      <div className="bg-[#f7f8f7] w-[97%] bg-[url('../public/roumingBg.png')] ml-[20px] bg-no-repeat bg-right mt-[100px] ml-5 mr-5 rounded-[20px] flex flex-col items-center">
        <h1 className="pt-[50px] text-center text-3xl font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
          Ռոումինգ  
        </h1>
        <div className="w-[670px] h-[174px] bg-white rounded-[20px] m-[30px] p-[10px]">
          <div className="flex">
            <p className="m-[10px]">
              <span className="border-b border-[#7ce00b] text-lg">
                Ռոումինգ
              </span>
            </p>
            <p className="mt-[10px] text-gray-500">Միջազգային զանգեր</p>
          </div>
          <div>
            <div className="flex flex-col">
              <p className="ml-[10px] text-lg">Երկիր</p>
              <div className="flex">
                <input
                  type="text"
                  name=""
                  placeholder="Նշեք Երկիրը"
                  className="w-[490px] h-[46px] border border-gray-300 rounded-[10px] text-lg p-[10px] m-[10px]"
                />
                <button className="w-[120px] h-[56px] mt-[3px] rounded-[10px] border-none bg-[#7ce00b] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[17px] transition-all duration-300 hover:bg-[#84f305] cursor-pointer">
                  <i className="fa-solid fa-magnifying-glass text-black relative -bottom-1"></i>{" "}
                  <span> Որոնել</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-gray-500 text-lg">Հիմնական ուղղություններ</p>
        <div>
          <div className="flex gap-5 m-[10px] pb-10">
            <div className="flex gap-[10px] bg-[white] p-[10px] rounded-[20px]">
              <img src="public/cypros.svg" alt="" />
              <p className="text-gray-500">
                <b>Կիպրոս</b>
              </p>
            </div>
            <div className="flex gap-[10px] bg-[white] p-[10px] rounded-[20px]">
              <img src="public/egypt.svg" alt="" />
              <p className="text-gray-500">
                <b>Եգիպտոս</b>
              </p>
            </div>
            <div className="flex gap-[10px] bg-[white] p-[10px] rounded-[20px]">
              <img src="public/georgie.svg" alt="" />
              <p className="text-gray-500">
                <b>Վրաստան</b>
              </p>
            </div>
            <div className="flex gap-[10px] bg-[white] p-[10px] rounded-[20px]">
              <img src="public/italy.svg" alt="" />
              <p className="text-gray-500">
                <b>Իտալիա</b>
              </p>
            </div>
            <div className="flex gap-[10px] bg-[white] p-[10px] rounded-[20px]">
              <img src="public/arab.svg" alt="" />
              <p className="text-gray-500">
                <b>ԱՄԷ</b>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f7f8f7] w-full mt-[100px]">
        <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[40px] ml-[30px] pt-[30px]">
          <b>Ucom ռոումինգ</b>
        </h1>
        <div className="flex flex-wrap justify-center">
          <div className="bg-white w-[318px] p-5 rounded-[20px] m-5">
            <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px]">
              Ակտիվացում *121#
            </h2>
            <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[19px] m-[10px]">
              <b>
                Արտերկրում Ձեր Ucom <br />
                հեռախոսահամարից օգտվելու <br />
                համար մինչև Հայաստանից <br />
                մեկնելն ակտիվացրեք <br />
                ռոումինգ ծառայությունը: <br />
                Ռոումինգի ակտիվացումն <br />
                անվճար է:
              </b>
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-2 border-[#7ce00b] bg-white font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mt-[100px] ml-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              <b>Ավելին</b>
            </button>
          </div>

          <div className="bg-white w-[318px] p-5 rounded-[20px] m-5">
            <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px]">
              Խորհուրդներ <br /> ռոումինգի համար
            </h2>
            <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[19px] m-[10px]">
              <b>
                Ucom ռոումինգի հետ միշտ <br />
                կապի մեջ եղեք Ձեր ընտանիքի <br />
                անդամների և ընկերների հետ <br />
                գործուղման և հանգստի <br />
                ժամանակ:
              </b>
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-2 border-[#7ce00b] bg-white font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mt-[95px] ml-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              <b>Ավելին</b>
            </button>
          </div>

          <div className="bg-white w-[318px] p-5 rounded-[20px] m-5">
            <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px]">
              Այցելուների <br /> համար
            </h2>
            <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[19px] m-[10px]">
              <b>
                Նո՞ր եք ժամանել Հայաստան: <br />
                Ձեր բջջային հեռախոսը <br />
                միացնելուն պես Դուք <br />
                անմիջապես կմիանաք Ucom <br />
                ցանցին։
              </b>
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-2 border-[#7ce00b] bg-white font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mt-[115px] ml-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              <b>Ավելին</b>
            </button>
          </div>

          <div className="bg-white w-[318px] p-5 rounded-[20px] m-5">
            <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px]">
              Ռոումինգ <br />
              ծառայություններ <br />
              օդում
            </h2>
            <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[19px] m-[10px]">
              <b>
                Շարունակե՜ք մնալ կապի մեջ
                <br />
                նույնիսկ թռիչքի ընթացքում։
                <br />
                Օգտագործեք AeroMobile
                <br />
                ռոումինգ ծառայություններն
                <br />
                ինքնաթիռում՝ պահպանելով
                <br />
                կապը ցանկացած
                <br />
                բարձրության վրա։
              </b>
            </p>
            <button className="p-[20px] px-5 rounded-[15px] border-2 border-[#7ce00b] bg-white font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mt-[40px] ml-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
              <b>Ավելին</b>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-5 justify-center mt-[100px] pb-10">
          {/* Card 1 - uTravel */}
          <div className="flex w-[647px] h-[400px] rounded-[20px] bg-[url('../public/cap.png')] bg-[length:50%] bg-no-repeat bg-right bg-white p-[5px]">
            <div className="m-[30px] gap-5">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-[25px]">
                <b>
                  uTravel ինտերնետ
                  <br /> փաթեթ
                </b>
              </h1>
              <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-xl">
                Ճանապարհն ուր էլ որ տանի, Ucom-ի հետ միշտ
                <br />
                կապի մեջ եք։ Վրաստան, ԱՄԷ, Եգիպտոս,
                <br />
                Իտալիա, Իսպանիա, Ավստրիա և մի շարք
                <br />
                հայտնի ուղղություններ մեկնելիս ակտիվացրեք <br />
                uTravel մատչելի ռոումինգ ինտերնետ <br />
                փաթեթներից մեկը։
              </p>
              <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] mt-[50px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
                Մանրամասն
              </button>
            </div>
          </div>

          {/* Card 2 - Ինտերնետ ռոումինգում */}
          <div className="flex w-[647px] h-[400px] rounded-[20px] bg-[url('../public/world.png')] bg-[length:50%] bg-no-repeat bg-right bg-white p-[5px]">
            <div className="m-[30px] gap-5">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-[25px]">
                <b>
                  Ինտերնետ
                  <br /> ռոումինգում
                  <br /> փաթեթներ
                </b>
              </h1>
              <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-xl">
                Եթե ցանկանում եք անընդմեջ կիսվել Ձեր
                <br />
                հանգստի գեղեցիկ դրվագներով, ակտիվացրե՛ք
                <br />
                Ինտերնետ ռոումինգում փաթեթներից որևէ
                <br />
                մեկը։
              </p>
              <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] mt-[70px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
                Մանրամասն
              </button>
            </div>
          </div>

          {/* Card 3 - Չաթ ռոումինգում */}
          <div className="flex w-[647px] h-[400px] rounded-[20px] bg-[url('../public/iphone.png')] bg-[length:50%] bg-no-repeat bg-right bg-white p-[5px]">
            <div className="m-[30px] gap-5">
              <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-[25px]">
                <b>Չաթ ռոումինգում</b>
              </h1>
              <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-xl">
                Եգիպտոս, Վրաստան, Հունաստան, ԱՄԷ,
                <br />
                Կիպրոս, Իտալիա, Իսպանիա կամ նշված այլ <br />
                ծովափնյա երկիր մեկնելիս մնացե՛ք կապի մեջ։
              </p>
              <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] mt-[150px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300">
                Մանրամասն
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-[50px] my-[50px] mt-[100px]">
        <p className="border-l-[7px] border-[#7ce00b] pl-4 text-lg">
          <b>
            *06․10․2025թ․-ից ՌԴ-ի տարածքում ռոումինգ ծառայությունների մատուցման
            <span className="text-[#7ce00b]">
              {" "}
              պայմանների
            </span> փոփոխություն։ <br />
            **01․04․2026թ․-ից Etisalat ԱՄԷ ցանցում գործելու են հետևյալ{" "}
            <span className="text-[#7ce00b]">սակագները։</span>
          </b>
        </p>
      </div>
    </>
  );
}

export default RoamingMain;

{
  /* <div className="roamingDiv">
  <h1 className="roamingTitle">Ռոումինգ</h1>
  <div className="whitePart">
    <div className="roamingCardPart1">
      <p className="roamingTypes1">
        <span className="type">Ռոումինգ</span>
      </p>
      <p className="roamingTypes2">Միջազգային զանգեր</p>
    </div>
    <div className="roamingCardPart2">
      <div className="country">
        <p className="countryTextes">Երկիր</p>
        <div className="inputBtn">
          <input
            type="text"
            name=""
            placeholder="Նշեք Երկիրը"
            id="countryInput"
          />
          <button className="searchBtn">
            <i class="fa-solid fa-magnifying-glass search"></i>{" "}
            <span className="searchSpan"> Որոնել</span>
          </button>
        </div>
      </div>
    </div>
  </div>
  <p className="directionsText">Հիմնական ուղղություններ</p>
  <div className="countrysDiv">
    <div className="countryCards">
      <div className="countryCard">
        <img src="public/cypros.svg" alt="" />
        <p className="countryText">
          <b>Կիպրոս</b>
        </p>
      </div>
      <div className="countryCard">
        <img src="public/egypt.svg" alt="" />
        <p className="countryText">
          <b>Եգիպտոս</b>
        </p>
      </div>
      <div className="countryCard">
        <img src="public/georgie.svg" alt="" />
        <p className="countryText">
          <b>Վրաստան</b>
        </p>
      </div>
      <div className="countryCard">
        <img src="public/italy.svg" alt="" />
        <p className="countryText">
          <b>Իտալիա</b>
        </p>
      </div>
      <div className="countryCard">
        <img src="public/arab.svg" alt="" />
        <p className="countryText">
          <b>ԱՄԷ</b>
        </p>
      </div>
    </div>
  </div>
</div>
<div className="ucomRoamingandTypes">
  <h1 className="roamingTitle2">
    <b>Ucom ռոումինգ</b>
  </h1>
  <div className="roamingCards">
    <div className="roamingCard">
      <h2 className="roamingCardTitle">Ակտիվացում *121#</h2>
      <p className="roamingCardText">
        <b>
          Արտերկրում Ձեր Ucom <br />
          հեռախոսահամարից օգտվելու <br />
          համար մինչև Հայաստանից <br />
          մեկնելն ակտիվացրեք <br />
          ռոումինգ ծառայությունը: <br />
          Ռոումինգի ակտիվացումն <br />
          անվճար է:
        </b>
      </p>
      <button className="moreDetailBtn1">
        <b>Ավելին</b>
      </button>
    </div>
    <div className="roamingCard">
      <h2 className="roamingCardTitle">
        Խորհուրդներ <br /> ռոումինգի համար
      </h2>
      <p className="roamingCardText">
        <b>
          Ucom ռոումինգի հետ միշտ <br />
          կապի մեջ եղեք Ձեր ընտանիքի <br />
          անդամների և ընկերների հետ <br />
          գործուղման և հանգստի <br />
          ժամանակ:
        </b>
      </p>
      <button className="moreDetailBtn2">
        <b>Ավելին</b>
      </button>
    </div>
    <div className="roamingCard">
      <h2 className="roamingCardTitle">
        Այցելուների <br /> համար
      </h2>
      <p className="roamingCardText">
        <b>
          Նո՞ր եք ժամանել Հայաստան: <br />
          Ձեր բջջային հեռախոսը <br />
          միացնելուն պես Դուք <br />
          անմիջապես կմիանաք Ucom <br />
          ցանցին։
        </b>
      </p>
      <button className="moreDetailBtn3">
        <b>Ավելին</b>
      </button>
    </div>
    <div className="roamingCard">
      <h2 className="roamingCardTitle">
        Ռոումինգ <br />
        ծառայություններ <br />
        օդում
      </h2>
      <p className="roamingCardText">
        <b>
          Շարունակե՜ք մնալ կապի մեջ
          <br />
          նույնիսկ թռիչքի ընթացքում։
          <br />
          Օգտագործեք AeroMobile
          <br />
          ռոումինգ ծառայություններն
          <br />
          ինքնաթիռում՝ պահպանելով
          <br />
          կապը ցանկացած
          <br />
          բարձրության վրա։
        </b>
      </p>
      <button className="moreDetailBtn4">
        <b>Ավելին</b>
      </button>
    </div>
  </div>
  <div className="suggestionsCards">
    <div className="suggestionsCard1">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>
            uTravel ինտերնետ
            <br /> փաթեթ
          </b>
        </h1>
        <p className="suggestionsText">
          Ճանապարհն ուր էլ որ տանի, Ucom-ի հետ միշտ
          <br />
          կապի մեջ եք։ Վրաստան, ԱՄԷ, Եգիպտոս,
          <br />
          Իտալիա, Իսպանիա, Ավստրիա և մի շարք
          <br />
          հայտնի ուղղություններ մեկնելիս ակտիվացրեք <br />
          uTravel մատչելի ռոումինգ ինտերնետ <br />
          փաթեթներից մեկը։
        </p>
        <button className="moreDetailsBtn1">Մանրամասն</button>
      </div>
    </div>

    <div className="suggestionsCard2">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>
            Ինտերնետ
            <br /> ռոումինգում
            <br /> փաթեթներ
          </b>
        </h1>
        <p className="suggestionsText">
          Եթե ցանկանում եք անընդմեջ կիսվել Ձեր
          <br />
          հանգստի գեղեցիկ դրվագներով, ակտիվացրե՛ք
          <br />
          Ինտերնետ ռոումինգում փաթեթներից որևէ
          <br />
          մեկը։
        </p>
        <button className="moreDetailsBtn2">Մանրամասն</button>
      </div>
    </div>
    <div className="suggestionsCard3">
      <div className="part1">
        <h1 className="suggestionsTitle">
          <b>Չաթ ռոումինգում</b>
        </h1>
        <p className="suggestionsText">
          Եգիպտոս, Վրաստան, Հունաստան, ԱՄԷ,
          <br />
          Կիպրոս, Իտալիա, Իսպանիա կամ նշված այլ <br />
          ծովափնյա երկիր մեկնելիս մնացե՛ք կապի մեջ։
        </p>
        <button className="moreDetailsBtn3">Մանրամասն</button>
      </div>
    </div>
  </div>
</div>
<div className="dateTextesDiv">
  <p className="dateText">
    <b>
      *06․10․2025թ․-ից ՌԴ-ի տարածքում ռոումինգ ծառայությունների մատուցման
      <span className="greenText">պայմանների</span> փոփոխություն։ <br />
      **01․04․2026թ․-ից Etisalat ԱՄԷ ցանցում գործելու են հետևյալ{" "}
      <span className="greenText">սակագները։</span>
    </b>
  </p>
</div> */
}
