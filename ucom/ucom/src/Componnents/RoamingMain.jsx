import React, { useState } from "react";
import { useGetDB } from "../hooks/useGetDB";

const TravelCard = ({ title, description, bgImage, btnMargin }) => {
  return (
    <div
      className="flex w-[647px] h-[400px] rounded-[20px] bg-no-repeat bg-right bg-white p-[5px] max-[1304px]:w-[550px] max-[1255px]:h-[500px] bg-right-bottom"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "50%",
      }}
    >
      <div className="m-[30px] gap-5">
        <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-[25px]">
          <b>{title}</b>
        </h1>
        <div className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] mx-5 my-5 text-xl">
          {description}
        </div>
        <button
          className={`p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300 max-[1255px]:mt-[10px] ${btnMargin}`}
        >
          Մանրամասն
        </button>
      </div>
    </div>
  );
};

function RoamingMain() {
  const [inputText, setText] = useState("");
  const { data: roamingCards } = useGetDB("roamingCards");
  const { data: roamingTypes } = useGetDB("roamingTypes");

  const InputChange = (e) => {
    setText(e.target.value);
  };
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
                      value={inputText}
                      onChange={InputChange}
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
              {roamingCards &&
                roamingCards.map((card) => (
                  <div
                    key={card.id}
                    className={`bg-[#f7f8f7] p-5 w-[318px] min-h-[400px] rounded-[20px] m-5 
                     flex flex-col justify-between
                     max-[1280px]:w-[400px] ${card.extraClasses}`}
                  >
                    <div>
                      <h2 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[24px] max-[1280px]:text-[28px] leading-tight">
                        {card.title}
                      </h2>
                      <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[19px] m-[10px] leading-snug">
                        <b>{card.description}</b>
                      </p>
                    </div>

                    <button
                      className={`p-[20px] px-5 rounded-[15px] border-2 border-[#7ce00b] bg-white 
                       font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] ml-[10px] 
                       cursor-pointer hover:bg-[#7ce00b] hover:text-white 
                       transition-all duration-300 w-fit ${card.btnMargin}`}
                    >
                      <b>Ավելին</b>
                    </button>
                  </div>
                ))}
            </div>
            <div className="flex flex-wrap gap-5 justify-center mt-[100px] pb-10 max-[1305px]:w-[1350px] max-[1160px]:ml-[100px] max-[1100px]:ml-[150px]">
              {roamingTypes &&
                roamingTypes.map((card) => (
                  <div
                    key={card.id}
                    className="flex flex-col justify-between w-[647px] h-[400px] rounded-[20px] bg-no-repeat bg-right bg-white p-[5px] max-[1304px]:w-[550px] max-[1255px]:h-[500px] bg-right-bottom border border-transparent hover:border-gray-200 transition-all shadow-sm"
                    style={{
                      backgroundImage: `url(${card.bgImage})`,
                      backgroundSize: "50%",
                    }}
                  >
                    <div className="m-[30px] flex flex-col gap-5 max-w-[60%]">
                      <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-[25px] leading-tight">
                        <b>{card.title}</b>
                      </h1>
                      <div className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-xl leading-relaxed">
                        {card.description}
                      </div>
                    </div>

                    <div className="m-[30px]">
                      <button
                        className={`p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent cursor-pointer hover:bg-[#7ce00b] hover:text-white transition-all duration-300 max-[1255px]:mt-[10px] w-fit font-bold ${card.btnMargin}`}
                      >
                        Մանրամասն
                      </button>
                    </div>
                  </div>
                ))}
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
