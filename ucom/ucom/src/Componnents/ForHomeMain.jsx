import { useGetDB } from "../hooks/useGetDB";

function ForHomeMain() {
  const { data: unityData } = useGetDB("unityData");
  const { data: unityTypesData } = useGetDB("unityTypesData");

  return (
    <>
      <div className="main">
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
        <div className="flex justify-around flex-wrap items-stretch px-4 gap-6 max-w-[1400px] mx-auto">
          {unityData &&
            unityData.map((plan) => (
              <div
                key={plan.id}
                className="w-[313px] max-[1298px]:w-[370px] 
                     flex flex-col justify-between
                     bg-white rounded-[20px] p-[10px]
                     transition-all duration-300
                     hover:shadow-[0px_0px_10px_rgba(0,0,0,0.3)]"
              >
                <div>
                  <div className="w-full h-[65px] bg-[#7ce00b] rounded-t-[20px] flex items-center">
                    <h1 className="pl-[20px] text-[white] text-[18px] font-bold">
                      {plan.name}
                    </h1>
                  </div>
                  <div className="mt-4">
                    {plan.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex gap-[10px] m-[12px] items-start"
                      >
                        {feature.icon === "image" ? (
                          <img
                            src={feature.image}
                            alt=""
                            className="w-[22px] h-[22px] mt-[2px]"
                          />
                        ) : (
                          <i
                            className={`fa-solid ${feature.icon} text-[#7ce00b] mt-[2px]`}
                          />
                        )}
                        <p className="text-[14px] leading-snug">
                          {feature.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-[100px]">
                  <div className="flex justify-between items-center px-[10px]">
                    <h2 className="text-2xl font-bold">{plan.price}</h2>
                    <span className="text-gray-500 font-semibold cursor-pointer">
                      Ավելին
                    </span>
                  </div>

                  <div className="flex justify-center mt-4">
                    <button
                      className="w-[271px] max-[1298px]:w-full h-[56px]
                                 rounded-[15px] bg-[#7ce00b] text-[white]
                                 transition-all duration-300
                                 hover:bg-[#98ff21] font-semibold"
                    >
                      Միանալ
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="ml-[50px] mt-[100px] border-l-[7px] border-[#7ce00b] pl-4">
          <p className="text-xl">
            <b>
              Օգտվեք Unity առաջարկներից, եթե Ձեր հասցեում հասանելի է Ucom
              ֆիքսված կապը։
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
        <div className="flex flex-wrap gap-[1px] justify-center mt-[100px] px-4 max-[1290px]:gap-[30px] w-[1350px]">
          {unityTypesData &&
            unityTypesData.map((offer) => (
              <div
                key={offer.id}
                className="flex border bg-[white] border-black w-[647px] min-h-[400px] rounded-[20px] mb-4 
                 max-[1295px]:w-[620px] 
                 max-[1214px]:flex-col max-[1214px]:w-[400px] max-[1214px]:h-auto 
                 overflow-hidden relative"
              >
                <div className="flex-1 m-[30px] flex flex-col justify-between z-10">
                  <div>
                    <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial_Narrow,sans-serif] text-[27px] leading-tight mb-4">
                      <b>{offer.title}</b>
                    </h1>
                    <p className="text-gray-500 text-[17px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial_Narrow,sans-serif] leading-relaxed">
                      {offer.description}
                    </p>
                  </div>

                  <button className="w-fit mt-6 p-[15px] px-8 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent cursor-pointer hover:bg-[#7ce00b] hover:text-white transition-all duration-300 font-bold">
                    Մանրամասն
                  </button>
                </div>

                <div
                  className="relative w-[280px] shrink-0 
                      max-[1214px]:w-full max-[1214px]:flex max-[1214px]:justify-center max-[1214px]:mt-4"
                >
                  <img
                    className={`
            absolute bottom-0 right-0 w-[300px] h-auto object-contain transition-transform duration-500 hover:scale-105
            max-[1214px]:static max-[1214px]:w-[250px] max-[1214px]:h-[250px]
            ${offer.imgClassCustom}
          `}
                    src={offer.imgSrc}
                    alt={offer.imgAlt}
                  />
                </div>
              </div>
            ))}
        </div>
        <div className="flex justify-between mt-[100px] px-4 items-center flex-wrap gap-8 max-[1295px]:w-[1350px]">
          <div>
            <img
              className="w-[643px] h-[376px] object-cover max-[1204px]:w-[500px] ml-[50px] "
              src="public/twoSim.webp"
              alt=""
            />
          </div>
          <div className="max-w-[643px]">
            <h1 className="m-5 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-3xl m-[20px] ">
              Unity Super SIM
            </h1>
            <p className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-xl m-5 text-[gray] m-[20px] max-[1295px]:text-[16px]">
              <b>
                Եթե Դուք Unity սակագնային պլանի բաժանորդ եք, Ձեր մտերիմները{" "}
                <br /> հնարավորություն ունեն ձեռք բերելու սուպեր շահավետ գնով ու
                շատ <br /> ներառումներով քարտեր։
              </b>
            </p>
            <button className="p-[20px] px-5 ml-5 rounded-[15px] bg-[#7ce00b] border-none w-[160px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] cursor-pointer transition-all duration-300 hover:bg-[#98ff21] m-[20px] max-[1295px]:text-[19px]">
              <b>Մանրամասն</b>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ForHomeMain;
