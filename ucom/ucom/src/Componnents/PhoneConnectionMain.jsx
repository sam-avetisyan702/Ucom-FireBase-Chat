import { useGetDB } from "../hooks/useGetDB";

const InfoCard = ({
  title,
  description,
  bgImage,
  btnMargin,
  customWidth = "w-[647px]",
}) => {
  return (
    <div
      className={`flex border border-black ${customWidth} h-[400px] rounded-[20px] bg-no-repeat bg-right max-[1304px]:w-[550px] max-[1255px]:h-[500px] bg-right-bottom`}
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "50%",
      }}
    >
      <div className="m-[30px] gap-5">
        <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[25px]">
          <b>{title}</b>
        </h1>
        <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-xl">
          {description}
        </p>
        <button
          className={`p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-[white] transition-all duration-300 max-[1255px]:mt-[10px] ${btnMargin}`}
        >
          Մանրամասն
        </button>
      </div>
    </div>
  );
};

function PhoneConnectionMain() {
  const { data: levelUpData2 } = useGetDB("levelUpData2");
  const { data: levelUpTypes } = useGetDB("levelUpTypes");

  return (
    <>
      <div className="m-[10px]">
        <div>
          <h1 className="mx-5 mt-[100px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] text-3xl">
            Սմարթֆոնների համար
          </h1>
          <p className="text-gray-500 text-lg mx-5 my-5">
            Փաթեթներ (ինտերնետ, զանգեր և SMS)
          </p>
        </div>

        <div className="border border-[#7ce00b] w-[550px] rounded-[20px] mx-5 mt-[30px]">
          <button className="p-[17px] w-[200px] text-[19px] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] border-none bg-[#7ce00b] rounded-[20px] cursor-pointer">
            Կանխավճարային
          </button>
          <button className="text-gray-500 bg-transparent border-none text-xl cursor-pointer mx-[17px] my-[17px]">
            հետվճարային
          </button>
          <button className="text-gray-500 bg-transparent border-none text-xl cursor-pointer mx-[17px] my-[17px]">
            Մարզային հատուկ առաջարկ
          </button>
        </div>
      </div>

      <div className="flex mt-[50px] justify-center flex-wrap max-[1291px]:justify-evenly max-[1265px]:ml-[70px] max-[1200px]:ml-[200px]">
        {levelUpData2.map((plan) => (
          <div
            key={plan.id}
            className={`w-[331px] rounded-[20px] transition-all duration-300 p-[10px] hover:shadow-[0px_0px_20px_0px_rgba(0,0,0,0.5)] max-[1298px]:w-[380px] ${plan.classNameCustom}`}
          >
            <h2 className="h-[30px] text-[white] font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] bg-[#6dbd11] rounded-t-[20px] p-[30px] flex items-center">
              {plan.name}
            </h2>

            <div className="mt-4">
              {plan.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex gap-[10px] m-[10px] text-[20px] items-start"
                >
                  {feature.icon === "image" ? (
                    <img
                      src={feature.image}
                      alt=""
                      className="w-[30px] h-[30px]"
                    />
                  ) : (
                    <i
                      className={`fa-solid ${feature.icon} text-[#6dbd11] text-[20px]`}
                    />
                  )}
                  <p className="text-gray-500 leading-tight">
                    {feature.text.includes("Uplay") ? (
                      <>
                        <span className="text-black font-bold">
                          {feature.text.split("՝")[0]}
                        </span>
                        ՝ <br />
                        <span className="text-[#6dbd11]">Uplay հարթակում</span>
                      </>
                    ) : (
                      <span className="text-black font-bold">
                        {feature.text}
                      </span>
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div
              className={`${plan.isRelative ? "relative bottom-[25px]" : ""} ${plan.mt}`}
            >
              <div className="flex justify-between p-[10px]">
                <h1 className="text-[2em] font-bold">{plan.price}</h1>
                <p className="mt-[15px] text-gray-500 font-bold cursor-pointer">
                  Ավելին
                </p>
              </div>
              <div className="flex justify-center">
                <button className="w-[300px] h-[60px] text-[white] border-none rounded-[20px] bg-[#7ce00b] text-[18px] transition-all duration-300 hover:bg-[#91ff14] max-[1298px]:w-[370px]">
                  <b>Միանալ</b>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-[10px] justify-center mt-[100px] max-[1305px]:w-[1350px]">
        <div className="flex flex-wrap gap-[10px] justify-center mt-[100px] max-[1305px]:w-[1350px]">
          {levelUpTypes &&
            levelUpTypes.map((card) => (
              <div
                key={card.id}
                className={`flex border border-black ${card.customWidth} h-[400px] rounded-[20px] bg-no-repeat bg-right max-[1304px]:w-[550px] max-[1255px]:h-[500px] bg-right-bottom`}
                style={{
                  backgroundImage: `url(${card.bgImage})`,
                  backgroundSize: "50%",
                }}
              >
                <div className="m-[30px] flex flex-col gap-5 w-[647px]">
                  <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-[25px] leading-tight">
                    <b>{card.title}</b>
                  </h1>
                  <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-xl leading-snug">
                    {card.description}
                  </p>
                  <button
                    className={`p-[20px] px-5 rounded-[15px] border-[3px] border-[#7ce00b] bg-transparent m-[10px] cursor-pointer hover:bg-[#7ce00b] hover:text-white transition-all duration-300 max-[1255px]:mt-[10px] w-fit font-bold ${card.btnMargin}`}
                  >
                    Մանրամասն
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
      <div className="flex m-[50px] justify-evenly mx-10 my-10">
        <div>
          <img
            className="w-[643px] h-[376px] rounded-[20px]"
            src="public/goldNumbers.webp"
            alt=""
          />
        </div>
        <div className="my-[100px]">
          <h1 className="font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px] text-3xl">
            <b>
              Ucom «գեղեցիկ» <br /> հեռախոսահամարներ
            </b>
          </h1>
          <p className="text-gray-500 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] m-[10px]">
            Միացե՛ք Ucom-ին՝ ընտրելով «գեղեցիկ» հեռախոսահամար։
          </p>
          <button className="p-[20px] rounded-[10px] text-center text-black py-5 px-5 font-['Franklin_Gothic_Medium',Arial_Narrow,Arial,sans-serif] bg-[#7ce00b] cursor-pointer transition-all duration-300 border-none m-[10px] hover:bg-[#84f305]">
            <b>Ընտրել</b>
          </button>
        </div>
      </div>
    </>
  );
}

export default PhoneConnectionMain;
