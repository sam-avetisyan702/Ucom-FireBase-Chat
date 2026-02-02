function RoamingMain() {
  return (
    <>
      <div className="main flex flex-col items-center ">
        <div className="flex justify-center max-[1300px]:ml-[50px] max-[1278px]:ml-[70px] max-[1244px]:ml-[100px] w-[1250px] max-[1190px]:ml-[150px] w-[1290px] max-[1145px]:ml-[200px] w-[1145px] max-[1120px]:ml-[230px] max-[1080px]:ml-[270px]">
          <div className="bg-[#f7f8f7] w-[1300px] bg-[url('../public/roumingBg.png')] bg-no-repeat bg-right-bottom mt-[100px] rounded-[20px] flex flex-col items-center">
            <h1 className="pt-[50px] text-center text-2xl md:text-3xl font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif]">
              Ռոումինգ
            </h1>
            <div className="w-[50%] flex justify-center flex-col md:w-[670px] h-auto md:h-[174px] bg-white rounded-[20px] m-[30px] p-[10px]">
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
        </div>

        <div className="mt-[100px] flex justify-center max-[1280px]:ml-[100px]">
          <div className="">
            <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[40px] ml-[30px] pt-[30px] max-[1280px]:ml-[50px] max-[1170px]:ml-[200px] max-[1160px]:ml-[250px]">
              <b>Ucom ռոումինգ</b>
            </h1>
            <div className="flex flex-wrap justify-evenly mt-[50px] max-[1280px]:w-[1370px] max-[1160px]:ml-[100px]">
              <div className="bg-[#f7f8f7] p-[10px] w-[318px] p-5 rounded-[20px] m-5 max-[1280px]:w-[400px]">
                <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] max-[1280px]:text-[28px]">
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

              <div className="bg-[#f7f8f7] p-[10px] w-[318px] p-5 rounded-[20px] m-5 max-[1280px]:w-[400px]">
                <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] max-[1280px]:text-[28px]">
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

              <div className="bg-[#f7f8f7] p-[10px] w-[318px] p-5 rounded-[20px] m-5 max-[1280px]:w-[400px] max-[1170px]:hidden">
                <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] max-[1280px]:text-[28px]">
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

              <div className="bg-[#f7f8f7] p-[10px] w-[318px] p-5 rounded-[20px] m-5 max-[1280px]:hidden">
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

            <div className="flex flex-wrap gap-5 justify-center mt-[100px] pb-10 max-[1305px]:w-[1350px] max-[1160px]:ml-[100px] max-[1100px]:ml-[150px]">
              <div className="flex w-[647px] h-[400px] rounded-[20px] bg-[url('../public/cap.png')] bg-[length:50%] bg-no-repeat bg-right bg-white p-[5px] max-[1304px]:w-[550px] max-[1255px]:h-[500px] bg-right-bottom">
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
                  <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] mt-[50px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300 max-[1255px]:mt-[10px]">
                    Մանրամասն
                  </button>
                </div>
              </div>
              <div className="flex w-[647px] h-[400px] rounded-[20px] bg-[url('../public/world.png')] bg-[length:50%] bg-no-repeat bg-right bg-white p-[5px] max-[1304px]:w-[550px] max-[1255px]:h-[500px] bg-right-bottom">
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
                  <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] mt-[70px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300 max-[1255px]:mt-[10px]">
                    Մանրամասն
                  </button>
                </div>
              </div>
              <div className="flex w-[647px] h-[400px] rounded-[20px] bg-[url('../public/iphone.png')] bg-[length:50%] bg-no-repeat bg-right bg-white p-[5px] max-[1304px]:w-[550px]max-[1255px]:h-[500px] bg-right-bottom">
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
                  <button className="p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] mt-[150px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300 max-[1255px]:mt-[10px]">
                    Մանրամասն
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-[50px] my-[50px] mt-[100px]">
          <p className="border-l-[7px] border-[#7ce00b] pl-4 text-lg">
            <b>
              *06․10․2025թ․-ից ՌԴ-ի տարածքում ռոումինգ ծառայությունների
              մատուցման
              <span className="text-[#7ce00b]">
                {" "}
                պայմանների
              </span> փոփոխություն։ <br />
              **01․04․2026թ․-ից Etisalat ԱՄԷ ցանցում գործելու են հետևյալ{" "}
              <span className="text-[#7ce00b]">սակագները։</span>
            </b>
          </p>
        </div>
      </div>
    </>
  );
}

export default RoamingMain;
