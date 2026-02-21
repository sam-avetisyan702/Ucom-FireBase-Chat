import { useState } from "react";
import { useGetDB } from "../hooks/useGetDB";

const FAQItem = ({ title, content, bgColor }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`w-[1100px] max-[1150px]:w-[90%] ${bgColor} rounded-[10px] flex flex-col p-[20px] cursor-pointer transition-all duration-500 shadow-lg`}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
        <p className="text-[white] text-[22px] md:text-[25px] font-['Franklin_Gothic_Medium',Arial,sans-serif] pr-4">
          <b className="font-bold">{title}</b>
        </p>
        <span
          className={`text-[white] text-[30px] font-bold transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
        >
          {isOpen ? "−" : "+"}
        </span>
      </div>

      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 mt-[20px]"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-[white] text-[18px] leading-relaxed border-t border-white/20 pt-4 whitespace-pre-line">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
};

function FiveGMain() {
  const { data: featuresData } = useGetDB("featuresData");
  const { data: fiveGCards } = useGetDB("fiveGCards");
  const { data: phonesData } = useGetDB("phonesData");
  const { data: faqCards } = useGetDB("faqCards");

  return (
    <>
      <div className="bg-[url('../public/greenandblackBG.webp')] mt-[20px] w-[100%] h-[8600px] max-[1285px]:w-[1315px]">
        <div className="flex justify-center flex-col items-center pt-[80px]">
          <img
            className="w-[370px] h-[160px]"
            src="public/logo_5g.svg"
            alt=""
          />
          <p className="text-[white] text-[75px]">ՓՈՐՁԻՐ ԱՊԱԳԱՆ</p>
        </div>

        <div className="relative w-full overflow-hidden flex items-center justify-center z-[1]">
          <img
            className="w-[600px] h-auto select-none pointer-events-none animate-[spin-slow will-change-transform]"
            src="public/greenObject.svg"
            alt=""
          />
          <img
            className="absolute left-[0px] w-[619px] h-[474px] animate-[goRight] max-[1280px]:w-[570px]"
            src="public/leftG.png"
            alt=""
          />
          <img
            className="absolute right-[0px] w-[619px] h-[474px] animate-[goLeft] max-[1280px]:w-[570px]"
            src="public/right5G.png"
            alt=""
          />
        </div>

        <div className="flex justify-center flex-col items-center mt-[150px]">
          <img src="public/logo_5g.svg" alt="" />
          <p className="text-[white] text-[65px]">ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐ</p>
        </div>

        <div className="flex justify-center p-[30px]">
          <div className="flex justify-between items-center bg-[radial-gradient(38.29%_92.09%_at_50%_50%,#003d31,#003a2f_28%,#003228_43%,#00241d_56%,#00110d_67%,#000000_74%)] w-full h-[688px] max-[1250px]:flex-col max-[1250px]:h-auto max-[1250px]:py-10">
            {featuresData &&
              featuresData.map((feature) => (
                <div
                  key={feature.id}
                  className="flex flex-col justify-center items-center gap-[30px] w-[432px] h-[363px] max-[1250px]:w-full"
                >
                  <img
                    className="w-[225px] h-[225px] max-[1250px]:w-[200px] max-[1250px]:h-[200px] object-contain"
                    src={feature.imgSrc}
                    alt={feature.title}
                  />

                  <h2 className="text-[white]">
                    <b className="font-bold max-[1250px]:text-[20px] uppercase tracking-wider">
                      {feature.title}
                    </b>
                  </h2>

                  <p className="text-[white] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-center px-4">
                    <b className="font-bold max-[1250px]:text-[16px] leading-snug">
                      {feature.description}
                    </b>
                  </p>
                </div>
              ))}
          </div>
        </div>

        <div className="flex justify-center items-center self-center">
          <img
            className="w-[950px] h-[500px] max-[1250px]:w-[900px] h-[420px]"
            src="public/speedDatchik.png"
            alt=""
          />
        </div>

        <div>
          <p className="text-[white] text-center text-[55px] mt-[200px]">
            ԱՄԵՆԱԼԱՅՆ ԱՄԵՆԱԼԱՅՆ ԾԱԾԿՈՒՅԹԸ <br /> ՀԱՅԱՍՏԱՆՈՒՄ
          </p>
          <p className="text-[white] text-center text-[45px]">
            ՀԱՍԱՆԵԼԻ ԲՆԱԿՉՈՒԹՅԱՆ 94%-ԻՆ
          </p>
        </div>

        <div>
          <iframe
            className="w-full h-[668px] mt-[100px] rounded-[50px] border-[none]"
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d168905.1092192414!2d44.52873320117184!3d40.18877748110166!3m2!1i1024!2i768!4f13.1!5e1!3m2!1shy!2sus!4v1767539127861!5m2!1shy!2sus"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div>
          <div className="flex gap-[50px] justify-center mt-[100px]">
            <p className="text-[white] text-[60px]">Փորձիր</p>
            <img src="public/whiteLogo5G.svg" alt="" />
            <p className="text-[white] text-[60px]">ինտերնետը*</p>
          </div>
        </div>

        <div className="flex justify-evenly mt-[50px]">
          <button className="bg-[linear-gradient(0deg,#99ffafb3,#65ea81b3_55%,#1faa64b3)] text-[white] border-[none] w-[376px] h-[78px] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] rounded-[15px]">
            <b className="font-[bold]">Կանխավճարային</b>
          </button>
          <button className="bg-[linear-gradient(0deg,#91cecbb3,#37afafb3_55%,#006851b3)] text-[white] border-[none] w-[376px] h-[78px] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] rounded-[15px]">
            <b className="font-[bold]">Հետվճարային</b>
          </button>
          <button className="border-[5px] border-solid border-[#6b7280] bg-[transparent] text-[white] w-[376px] h-[78px] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] rounded-[15px]">
            <b className="font-[bold]">Հատուկ մարզային</b>
          </button>
        </div>

        <div className="flex justify-between p-[30px] mt-[50px] max-[1300px]:justify-around flex-wrap gap-y-10">
          {fiveGCards &&
            fiveGCards.map((card) => (
              <div key={card.id} className={`${card.extraClasses}`}>
                <div className="bg-[white] w-[310px] h-[600px] rounded-[45px_45px_20px_20px] max-[1280px]:w-[360px] shadow-lg">
                  <div className="bg-[url('../public/cardBg.webp')] bg-[length:100%] bg-no-repeat w-[310px] flex justify-between max-[1280px]:w-[362px]">
                    <img
                      className="w-[120px] h-[73px] m-[10px] ml-[30px]"
                      src={card.logo}
                      alt="LevelUp"
                    />
                    {card.hasStar && (
                      <img
                        className="w-[60px] h-[60px] relative top-[20px] right-[30px]"
                        src="public/smallStar.webp"
                        alt="Star"
                      />
                    )}
                  </div>
                  <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] mx-auto max-[1280px]:w-[340px]">
                    <div className="ml-[20px] mt-[40px]">
                      <img
                        className="w-[24px] h-[24px]"
                        src="public/phone.svg"
                        alt=""
                      />
                    </div>
                    <div className="mt-[30px]">
                      <p className="text-[20px] font-bold">
                        <span className="text-[#44b75d] text-[25px]">
                          {card.minutes}
                        </span>{" "}
                        րոպե
                      </p>
                      <img
                        className="w-[84px] h-[24px]"
                        src="public/flags.svg"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] mx-auto max-[1280px]:w-[340px]">
                    <div className="ml-[20px] mt-[40px]">
                      <img
                        className="w-[24px] h-[24px]"
                        src="public/planet.svg"
                        alt=""
                      />
                    </div>
                    <div className="mt-[30px]">
                      <p className="text-[20px] font-bold">
                        <span className="text-[#44b75d] text-[25px]">
                          {card.internet}
                        </span>{" "}
                        {card.internet !== "Անսահմանափակ" && "ինտերնետ"}
                      </p>
                      {card.appsIcon && (
                        <img
                          className="w-[84px] h-[24px]"
                          src={card.appsIcon}
                          alt=""
                        />
                      )}
                      <p className="text-[#6b7280] text-[13px]">
                        {card.internet === "Անսահմանափակ"
                          ? "ինտերնետ"
                          : "Անվճար հավելվածներ"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] mx-auto max-[1280px]:w-[340px]">
                    <div className="ml-[20px] mt-[40px]">
                      <img
                        className="w-[24px] h-[24px]"
                        src={
                          card.roaming
                            ? "public/roaming-prepaid.svg"
                            : "public/uplayGreenLogo.svg"
                        }
                        alt=""
                      />
                    </div>
                    <div className="mt-[30px]">
                      <p className="text-[20px] font-bold">
                        <span className="text-[#44b75d] text-[25px]">
                          {card.roaming ? card.roaming : card.tvChannels}
                        </span>{" "}
                        {card.roaming ? "" : "Հեռուստալիք"}
                      </p>
                      <p className="text-[#6b7280] text-[13px]">
                        {card.roaming ? "Ինտերնետ ռոումինգ" : "Uplay Հարթակում"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between bg-[white] w-[310px] h-[130px] rounded-[20px] mt-[20px] max-[1280px]:w-[360px] shadow-md">
                  <div className="text-center ml-[20px] mt-[20px]">
                    <p className="text-[#2e676d] text-[20px] font-bold">
                      <span className="text-[35px] text-black">
                        {card.price}
                      </span>{" "}
                      <br /> ֏/ամիս
                    </p>
                  </div>
                  <div className="m-[30px]">
                    <button className="bg-[url('../public/btn_bg.png')] w-[170px] h-[46px] rounded-[10px] text-[white] font-bold hover:brightness-110 transition-all">
                      Միանալ
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div>
          <div className="flex justify-center gap-[30px] mt-[170px]">
            <img src="public/whiteLogo5G.svg" alt="" />
            <p className="text-[50px] text-[white]">ՍՄԱՐԹՖՈՆՆԵՐ</p>
          </div>
          <div className="flex justify-center">
            <p className="text-[white] text-[20px]">
              Գնիր քո նոր 5G սմարթֆոնը մեր{" "}
              <ins className="no-underline">
                <b className="font-[bold] border-b-[2px] border-solid border-[white]">
                  օնլայն խանութից
                </b>
              </ins>
            </p>
          </div>
        </div>

        <section className="bg-black py-10">
          {" "}
          <div className="flex flex-wrap justify-between p-[30px] mt-[150px] gap-10 max-[1280px]:justify-around">
            {phonesData &&
              phonesData.map((phone) => (
                <div
                  key={phone.id}
                  className={`flex flex-col justify-center items-center w-[250px] gap-[20px] transition-all duration-300
                       ${phone.hideOnMobile ? "max-[1280px]:hidden" : ""}`}
                >
                  <div className="relative group">
                    <img
                      className="w-[145px] h-[300px] shadow-[0px_0px_100px_0px_rgba(255,255,255,0.2)] 
                           rounded-[20px] object-contain transition-transform duration-500 group-hover:scale-110"
                      src={phone.img}
                      alt={phone.name}
                    />
                  </div>
                  <h2 className="text-[white] font-sans text-[22px] text-center h-[60px] flex items-center font-medium">
                    {phone.name}
                  </h2>
                  <p className="text-[white] text-[20px]">
                    <b className="font-bold max-[1280px]:text-[25px]">
                      {phone.price}
                    </b>
                  </p>
                  <button
                    className="bg-[url('../public/btn_bg.png')] bg-cover bg-center w-[200px] h-[46px] 
                               border-none rounded-[10px] text-[white] font-bold 
                               hover:brightness-125 active:scale-95 transition-all"
                  >
                    Գնել
                  </button>
                </div>
              ))}
          </div>
        </section>

        <div className="flex justify-between bg-[url('../public/transfer_bg.webp')] bg-cover bg-[100%] w-full h-[670px]">
          <div className="flex flex-col justify-center m-[100px]">
            <img src="public/logo_5g.svg" alt="" />
          </div>
          <div className="flex flex-col justify-center items-center mt-[100px] mr-[100px] w-[750px]">
            <h1 className="text-[white] text-[41px]">
              Փորձիր 5-րդ սերնդի օպերատորին
            </h1>
            <h1 className="text-[white] text-[60px]">Արի Ucom` քո համարով</h1>
            <button className="bg-[url('../public/btn_bg.png')] w-[350px] h-[75px] border-[none] rounded-[15px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white] text-[30px] m-[50px]">
              <b className="font-[bold]">Միանալ</b>
            </button>
          </div>
        </div>

        <div>
          <div className="flex justify-center mt-[100px] gap-[30px]">
            <h1 className="text-[white] text-[40px]">ԻՆՉՊԵ՞Ս ՄԻԱՆԱԼ</h1>
            <img
              className="w-[103px] h-[45px] mt-[15px]"
              src="public/5Glogo.svg"
              alt=""
            />
            <h1 className="text-[white] text-[40px]">ՑԱՆՑԻՆ</h1>
          </div>
          <h1 className="text-[white] text-center text-[25px]">
            5G ցանցին միանալու համար պարզապես թարմացրու
            <br /> սմարթֆոնիդ կարգավորումները
          </h1>
        </div>

        <div>
          <div className="flex justify-between p-[200px]">
            <div>
              <img className="rounded-[50px]" src="public/stepImg.png" alt="" />
            </div>
            <div>
              <img src="public/steps.png" alt="" />
            </div>
          </div>
        </div>

        <div className="flex justify-center flex-col gap-[20px] items-center mt-[100px] pb-20">
          {faqCards &&
            faqCards.map((item) => (
              <FAQItem
                key={item.id}
                title={item.title}
                content={item.content}
                bgColor={item.bgColor}
              />
            ))}
        </div>
      </div>
    </>
  );
}

export default FiveGMain;
