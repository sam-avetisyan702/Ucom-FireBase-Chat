import React from "react";
import { useEffect, useState } from "react";
import { useGetDB } from "../hooks/useGetDB";

function HomeMain() {
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const handlePhoneChange = (e) => {
    setPhone(e.target.value);
    if (e.target.value.length < 8) {
      setPhoneError("Հեռախոսահամարը պետք է պարունակի 8 նիշ");
    } else {
      setPhoneError("");
    }
  };

  const { data: adImgData, loading, error } = useGetDB("adImgData");
  const { data: levelUpData } = useGetDB("levelUpData");
  const { data: subSteps } = useGetDB("subSteps");
  const { data: ucomTypesData } = useGetDB("ucomTypesData");
  const { data: newsData } = useGetDB("newsData");

  return (
    <>
      <div className="main">
        <div className="flex justify-center mt-[50px] w-[100%] max-[1294px]:w-[1340px] items-center align-center">
          <div className="flex justify-center align-center">
            <div className="flex justify-center items-center">
              <img
                className="w-[97%] rounded-[20px] max-[1294px]:w-[1300px] max-[1250px]:w-[1250px] max-[1238px]:w-[1350px max-[1188px]:w-[1250px]"
                src="/contentImg.webp"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center max-w-[1350px]">
          <div className="flex justify-evenly mt-[50px]">
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              {adImgData.map((item, index) => (
                <div key={index} className="text-center rounded-[20px]">
                  <img
                    src={item.img}
                    className="w-[300px] h-[400px] object-contain mx-auto rounded-[20px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center w-[1340px]">
          <div className="flex justify-evenly mt-[100px] max-[1246px]:ml-[30px]">
            {levelUpData.map((el) => (
              <div
                key={el.id}
                className="w-[331px] rounded-[20px] 
                   transition-all duration-300 
                   p-[10px] 
                   hover:shadow-[0px_0px_20px_0px_rgba(0,0,0,0.5)]
                   flex flex-col"
              >
                <h2
                  className="h-[30px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] 
                       bg-[#6dbd11] rounded-t-[20px] 
                       p-[30px] text-[white] flex items-center"
                >
                  {el.name}
                </h2>

                <div className="flex-grow">
                  {el.features.internet && (
                    <div className="flex gap-[10px] m-[10px] text-[20px]">
                      <i className="fa-solid fa-earth-africa text-[#6dbd11]" />
                      <p className="text-gray-500">
                        <span className="text-black">
                          <b>
                            {el.features.internet.type === "unlimited"
                              ? "Անսահմանափակ"
                              : `${el.features.internet.amount} ${el.features.internet.unit}`}
                          </b>
                        </span>{" "}
                        ինտերնետ
                      </p>
                    </div>
                  )}

                  {el.features.minutes && (
                    <div className="flex gap-[10px] m-[10px] text-[20px]">
                      <i className="fa-solid fa-mobile text-[#6dbd11]" />
                      <p className="text-gray-500">
                        <span className="text-black">
                          <b>{el.features.minutes}</b>
                        </span>{" "}
                        րոպե
                      </p>
                    </div>
                  )}

                  {el.features.sms && (
                    <div className="flex gap-[10px] m-[10px] text-[20px]">
                      <i className="fa-regular fa-comment text-[#6dbd11]" />
                      <p className="text-gray-500">
                        <span className="text-black">
                          <b>{el.features.sms}</b>
                        </span>{" "}
                        SMS
                      </p>
                    </div>
                  )}

                  {el.features.roaming && (
                    <div className="flex gap-[10px] m-[10px] text-[20px]">
                      <i className="fa-solid fa-wifi text-[#6dbd11]" />
                      <p className="text-gray-500">
                        <span className="text-black">
                          <b>
                            {el.features.roaming.amount}
                            {el.features.roaming.unit}
                          </b>
                        </span>{" "}
                        ռոումինգում
                      </p>
                    </div>
                  )}

                  {el.features.homeInternet && (
                    <div className="flex gap-[10px] m-[10px] text-[20px]">
                      <i className="fa-regular fa-house text-[#6dbd11]" />
                      <p className="text-gray-500">
                        <span className="text-black">
                          <b>
                            {el.features.homeInternet.speed}{" "}
                            {el.features.homeInternet.unit}
                          </b>
                        </span>{" "}
                        տան ինտերնետ
                      </p>
                    </div>
                  )}

                  {el.features.tv && (
                    <div className="flex gap-[10px] m-[10px] text-[20px]">
                      <img
                        src="/uplay.png"
                        alt=""
                        className="w-[30px] h-[30px]"
                      />
                      <p className="text-gray-500">
                        <span className="text-black">
                          <b>{el.features.tv.channels}+</b>
                        </span>{" "}
                        հեռուստաալիք՝ <br />
                        <span className="text-[#6dbd11]">
                          {el.features.tv.platform} հարթակում
                        </span>
                      </p>
                    </div>
                  )}

                  {el.features.bonusDevices &&
                    el.features.bonusDevices.map((device, index) => (
                      <div
                        key={index}
                        className="flex gap-[10px] m-[10px] text-[20px]"
                      >
                        <i className="fa-solid fa-ticket text-[#6dbd11]" />
                        <p className="text-gray-500">
                          <span className="text-black">
                            <b>Անվճար</b>
                          </span>{" "}
                          {device}
                        </p>
                      </div>
                    ))}
                </div>

                <div className="mt-[30px]">
                  <div className="flex justify-between p-[10px]">
                    <h1 className="text-[2em] font-bold">
                      {el.price.toLocaleString()}֏
                    </h1>
                    <p className="mt-[15px] text-gray-500 font-bold">Ավելին</p>
                  </div>

                  <div className="flex justify-center">
                    <button className="w-[300px] h-[60px] text-[white] border-[none] rounded-[20px] bg-[#7ce00b] text-[18px] transition-all duration-300 hover:bg-[#91ff14]">
                      <b>Միանալ</b>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-[50px]">
          <h1 className="text-[2em] font-bold text-center">
            Դարձեք Ucom-ի բաժանորդ Ձեր հեռախոսահամարով
          </h1>
        </div>

        <div className="flex justify-evenly mt-[40px] max-[1161px]:w-[1300px] justify-center">
          <div className="flex justify-evenly gap-[20px] p-[8px] max-[1165px]:w-[1366px]">
            {subSteps.map((step) => (
              <div
                key={step.id}
                className="w-[431px] h-[266px] border border-gray-200 rounded-[20px] 
                       p-10 flex flex-col items-start bg-white shadow-sm 
                       max-[1170px]:w-[400px]"
              >
                <div
                  className="text-[28px] ml-[20px] mt-[20px] 
                            rounded-full bg-[#f2f2f2] 
                            w-[50px] h-[50px] 
                            flex items-center justify-center font-medium"
                >
                  {step.stepNumber}
                </div>
                <p className="mt-6 text-[20px] ml-[20px] leading-tight text-[#1a1a1a]">
                  <span className={step.isBold ? "font-bold" : ""}>
                    {step.description}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h2 className="m-[20px] text-[1.5em] font-bold">
            Բջջային համարի տեղափոխում
          </h2>
          <p className="text-gray-500 text-[13.5px] ml-[20px]">
            Ուզում եք միանալ Ucom-ին, բայց չե՞ք ցանկանում փոխել այլ օպերատորի
            Ձեր հեռախոսահամարը: Պարզապես լրացրեք անհրաժեշտ տվյալները ստորև,
            միացեք Ucom-ին:
          </p>
          <div className="flex m-[20px] items-center">
            <i className="fa-solid fa-user text-[35px]"></i>
            <p className="mt-[7px] ml-2">
              Տեղափոխվող համարների քանակը անսահմանափակ է
            </p>
          </div>
          <div className="flex m-[20px] items-center">
            <i className="fa-solid fa-sim-card text-[35px]"></i>
            <p className="mt-[7px] ml-2">
              Համարը Ucom-ի ցանց տեղափոխելն անվճար է
            </p>
          </div>
          <div className="ml-[20px] flex gap-4">
            <button className="w-[100px] h-[50px] border-none rounded-[10px] bg-[#7ce00b] transition-all duration-300 hover:bg-[#91ff14] p-[10px]">
              <b>Միանալ</b>
            </button>
            <button className="border-none bg-black text-gray-500 text-[20px] m-[10px]">
              <b>Ավելին</b>
            </button>
          </div>
        </div>

        <div className="flex mt-[100px]">
          <div className="m-[30px]">
            <img src="/Esim.webp" alt="" className="w-[620px] rounded-[20px]" />
          </div>
          <div className="flex flex-col mt-[100px]">
            <h1 className="font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] ml-[30px] text-[2em] font-bold">
              Mobile ID
            </h1>
            <p className="text-gray-500 ml-[30px]">
              Mobile ID ծառայության շնորհիվ կարող եք անցնել նույնականացում և
              ստորագրել փաստաթղթեր էլեկտրոնային եղանակով՝ արագ և անվտանգ։
              Ծառայությունը հասանելի է վավեր նույնականացման քարտ ունեցող բոլոր
              ֆիզիկական անձանց։
            </p>
            <button className="w-[130px] h-[60px] border-none rounded-[10px] bg-[#7ce00b] transition-all duration-300 hover:bg-[#91ff14] m-[30px]">
              <b>Մանրամասն</b>
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center mt-[100px]">
          <div className="flex justify-evenly p-[10px] w-[1340px] max-[1186px]:justify-evenly items-evenly max-[1065px]:w-[1340px]">
            <div className="w-[781px] h-[454px] rounded-[20px] bg-[url('/chageBackground.png')] bg-no-repeat bg-[length:60%] bg-right-bottom m-[10px]">
              <h1 className="p-[20px] text-[2em] font-bold">
                Լիցքավորեք Ձեր հաշիվն առցանց
              </h1>
              <p className="text-gray-500 text-[14px] ml-[20px]">
                Մուտքագրեք Ձեր Ucom շարժական կամ ֆիքսված ծառայությունների
                համարը:
              </p>
              <p className="text-[20px] ml-[20px] border-b-2 border-[#7ce00b] w-[190px]">
                Հեռախոսահամար
              </p>
              <p className="m-[20px]">Մուտքագրեք հեռախոսահամարը</p>
              <div className="flex justify-around items-center">
                <input
                  className="w-[300px] h-[50px] rounded-[20px] border border-[#d1d1d1] text-[20px] px-4"
                  placeholder="xx xxx xxx"
                  type="number"
                  value={phone}
                  onChange={handlePhoneChange}
                />
                {phoneError && (
                  <p className="text-red-500 text-[12px] mt-2 ml-4">
                    {phoneError}
                  </p>
                )}
                <div className="border border-[#7ce00b] flex justify-center w-[170px] p-[10px] rounded-[10px] items-center gap-2 cursor-pointer">
                  <i className="fa-solid fa-wallet"></i>
                  <p className="font-bold">Վճարել</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center w-[553px] h-[454px] rounded-[20px] m-[10px]">
              <h1 className="p-[20px] w-full text-center text-[2em] font-bold">
                Ucom հավելվածներ
              </h1>
              <p className="text-gray-500 text-[14px] ml-[20px] w-full text-center">
                Բացահայտեք հարմարավետության նոր ձևաչափ մեր նորարարական բջջային
                հավելվածների միջոցով։
              </p>
              <div className="flex flex-wrap justify-center">
                <div className="w-[200px] text-center transition-all duration-300 rounded-[10px] p-[10px] cursor-pointer hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)] flex flex-col items-center">
                  <img
                    src="/ucom.png"
                    className="w-[48px] h-[48px] m-[10px]"
                    alt="Ucom"
                  />
                  <p>Ucom</p>
                </div>
                <div className="w-[200px] text-center transition-all duration-300 rounded-[10px] p-[10px] cursor-pointer hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)] flex flex-col items-center">
                  <img
                    src="/UplayWithBg.png"
                    className="w-[48px] h-[48px] m-[10px]"
                    alt="Uplay"
                  />
                  <p>Uplay</p>
                </div>
                <div className="w-[200px] text-center transition-all duration-300 rounded-[10px] p-[10px] cursor-pointer hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)] flex flex-col items-center">
                  <img
                    src="/Upay.svg"
                    className="w-[48px] h-[48px] m-[10px]"
                    alt="Upay"
                  />
                  <p>Upay</p>
                </div>
                <div className="w-[200px] text-center transition-all duration-300 rounded-[10px] p-[10px] cursor-pointer hover:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.3)] flex flex-col items-center">
                  <img
                    src="/Ukid.svg"
                    className="w-[48px] h-[48px] m-[10px]"
                    alt="uKid"
                  />
                  <p>uKid</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="flex justify-center mt-[100px]">
              {ucomTypesData.map((card) => (
                <div
                  key={card.id}
                  className="flex w-[657px] h-[236px] justify-between rounded-[20px] 
                     transition-all duration-300 border-2 border-white m-[10px] 
                     hover:shadow-[0px_0px_5px_0px_rgba(0,0,0,0.2)] 
                     hover:border-[#7ce00b] max-[1190px]:h-[300px]"
                >
                  <div className="flex flex-col justify-center ml-[40px]">
                    <h2 className="mb-[10px] text-[1.5em] font-bold">
                      {card.title}
                    </h2>
                    <p className="text-gray-500 text-[13px]">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex justify-end relative right-[-10px] bottom-[10px]">
                    <img
                      src={card.image}
                      className="w-[327px] h-[232px] m-[10px] rounded-[20px] max-[1190px]:relative top-[65px]"
                      alt={card.alt}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h1 className="ml-[20px] text-[2em] font-bold mt-10">Նորություններ</h1>

        <div className="flex justify-center mt-[40px] mb-[10px] max-[1274px]:w-[1350px]">
          {newsData.map((item) => (
            <div
              key={item.id}
              className="newsCard flex flex-col justify-center items-center"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-[431px] h-[288px] rounded-[20px] max-[1338px]:w-[400px]"
              />

              <p className="text-gray-500 mt-[20px] mr-[250px]">{item.date}</p>

              <p className="mt-[10px] max-w-[431px] ml-[20px]">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default HomeMain;
