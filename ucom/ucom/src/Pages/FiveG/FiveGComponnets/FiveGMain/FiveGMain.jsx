function FiveGMain() {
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
          <div className="flex justify-between items-center bg-[radial-gradient(38.29%_92.09%_at_50%_50%,#003d31,#003a2f_28%,#003228_43%,#00241d_56%,#00110d_67%,#000000_74%)] w-full h-[688px]">
            <div className="flex flex-col justify-center items-center gap-[30px] w-[432px] h-[363px]">
              <img
                className="w-[225px] h-[225px] max-[1250px]:w-[200px] h-[200px]"
                src="public/racket.png"
                alt=""
              />
              <h2 className="text-[white]">
                <b className="font-[bold] max-[1250px]:text-[20px]">ԱՎԵԼԻ ԱՐԱԳ</b>
              </h2>
              <p className="text-[white] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-center">
                <b className="font-[bold] max-[1250px]:text-[16px]">Մինչև 3x ավելի արագ, քան 4G-ն</b>
              </p>
            </div>

            <div className="flex flex-col justify-center items-center gap-[30px] w-[432px] h-[363px]">
              <img
                className="w-[225px] h-[225px] max-[1250px]:w-[200px] h-[200px]"
                src="public/star2.png"
                alt=""
              />
              <h2 className="text-[white]">
                <b className="font-[bold] max-[1250px]:text-[20px]">ԱՎԵԼԻ ՀԶՈՐ</b>
              </h2>
              <p className="text-[white] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-center">
                <b className="font-[bold] max-[1250px]:text-[16px]">
                  Հուսալի կապ, նույնիսկ երբ բոլորը
                  <br />
                  միաժամանակ առցանց են
                </b>
              </p>
            </div>

            <div className="flex flex-col justify-center items-center gap-[30px] w-[432px] h-[363px]">
              <img
                className="w-[225px] h-[225px] max-[1250px]:w-[200px]"
                src="public/layer.png"
                alt=""
              />
              <h2 className="text-[white]">
                <b className="font-[bold] max-[1250px]:text-[20px]">ՆՈՐԱՐԱՐ</b>
              </h2>
              <p className="text-[white] text-[20px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-center">
                <b className="font-[bold] max-[1250px]:text-[16px]">
                  Նորարար լուծումներ,
                  <br /> հեղափոխական
                  <br /> հնարավորություններ
                </b>
              </p>
            </div>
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

        <div className="flex justify-between p-[30px] mt-[50px] max-[1300px]:justify-around">
          <div>
            <div className="bg-[white] w-[310px] h-[600px] rounded-[45px_45px_20px_20px] max-[1280px]:w-[360px]">
              <div className="bg-[url('../public/cardBg.webp')] bg-[length:100%] bg-no-repeat w-[310px] flex justify-between max-[1280px]:w-[362px]">
                <img
                  className="w-[120px] h-[73px] m-[10px] ml-[30px]"
                  src="public/levelup-2500.svg"
                  alt=""
                />
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[395px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/phone.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        1000
                      </span>{" "}
                      րոպե
                    </b>
                  </p>
                  <img
                    className="w-[84px] h-[24px]"
                    src="public/flags.svg"
                    alt=""
                  />
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/planet.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        20
                      </span>{" "}
                      ԳԲ ինտերնետ
                    </b>
                  </p>
                  <img
                    className="w-[84px] h-[24px]"
                    src="public/apps.svg"
                    alt=""
                  />
                  <p className="text-[#6b7280] text-[13px]">
                    Անվճար հավելվածներ
                  </p>
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        33
                      </span>{" "}
                      Հեռուստալիք
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">Uplay Հարթակում</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between bg-[white] w-[310px] h-[130px] rounded-[20px] mt-[20px] max-[1280px]:w-[360px]">
              <div className="text-center ml-[20px] mt-[20px]">
                <p className="text-[#2e676d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
                  <b className="font-[bold]">
                    <span className="text-[35px] text-[#000000]">2500</span>{" "}
                    <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="m-[30px]">
                <button className="bg-[url('../public/btn_bg.png')] w-[170px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
                  <b className="font-[bold]">Միանալ</b>
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-[white] w-[310px] h-[600px] rounded-[45px_45px_20px_20px] max-[1280px]:w-[360px]">
              <div className="bg-[url('../public/cardBg.webp')] bg-[length:100%] bg-no-repeat w-[310px] flex justify-between max-[1280px]:w-[362px]">
                <img
                  className="w-[120px] h-[73px] m-[10px] ml-[30px]"
                  src="public/levelup-3000.svg"
                  alt=""
                />
                <img
                  className="w-[60px] h-[60px] relative top-[20px] right-[30px]"
                  src="public/smallStar.webp"
                  alt=""
                />
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/phone.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        1500
                      </span>{" "}
                      րոպե
                    </b>
                  </p>
                  <img
                    className="w-[84px] h-[24px]"
                    src="public/flags.svg"
                    alt=""
                  />
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/planet.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        30
                      </span>{" "}
                      ԳԲ ինտերնետ
                    </b>
                  </p>
                  <img
                    className="w-[84px] h-[24px]"
                    src="public/apps2.svg"
                    alt=""
                  />
                  <p className="text-[#6b7280] text-[13px]">
                    Անվճար հավելվածներ
                  </p>
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        33
                      </span>{" "}
                      Հեռուստալիք
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">Uplay Հարթակում</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between bg-[white] w-[310px] h-[130px] rounded-[20px] mt-[20px] max-[1280px]:w-[360px]">
              <div className="text-center ml-[20px] mt-[20px]">
                <p className="text-[#2e676d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
                  <b className="font-[bold]">
                    <span className="text-[35px] text-[#000000]">3000</span>{" "}
                    <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="m-[30px]">
                <button className="bg-[url('../public/btn_bg.png')] w-[170px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
                  <b className="font-[bold]">Միանալ</b>
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-[white] w-[310px] h-[600px] rounded-[45px_45px_20px_20px] max-[1280px]:w-[360px]">
              <div className="bg-[url('../public/cardBg.webp')] bg-[length:100%] bg-no-repeat w-[310px] flex justify-between max-[1280px]:w-[362px]">
                <img
                  className="w-[120px] h-[73px] m-[10px] ml-[30px]"
                  src="public/levelup-4000.svg"
                  alt=""
                />
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/phone.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        500
                      </span>{" "}
                      րոպե
                    </b>
                  </p>
                  <img
                    className="w-[84px] h-[24px]"
                    src="public/flags.svg"
                    alt=""
                  />
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px]  max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/planet.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        Անսահմանափակ
                      </span>
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">ինտերնետ</p>
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px] max-[1280px]:w-[340px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        33
                      </span>{" "}
                      Հեռուստալիք
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">Uplay Հարթակում</p>
                </div>
              </div>
            </div>

            <div className="flex justify-between bg-[white] w-[310px] h-[130px] rounded-[20px] mt-[20px] max-[1280px]:w-[360px]">
              <div className="text-center ml-[20px] mt-[20px]">
                <p className="text-[#2e676d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
                  <b className="font-[bold]">
                    <span className="text-[35px] text-[#000000]">4000</span>{" "}
                    <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="m-[30px]">
                <button className="bg-[url('../public/btn_bg.png')] w-[170px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
                  <b className="font-[bold]">Միանալ</b>
                </button>
              </div>
            </div>
          </div>

          <div className="max-[1300px]:hidden">
            <div className="bg-[white] w-[310px] h-[600px] rounded-[45px_45px_20px_20px]">
              <div className="bg-[url('../public/cardBg.webp')] bg-[length:100%] bg-no-repeat w-[310px] flex justify-between">
                <img
                  className="w-[120px] h-[73px] m-[10px] ml-[30px]"
                  src="public/levelup-5000.svg"
                  alt=""
                />
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/phone.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        3000
                      </span>{" "}
                      րոպե
                    </b>
                  </p>
                  <img
                    className="w-[84px] h-[24px]"
                    src="public/flags.svg"
                    alt=""
                  />
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/planet.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        Անսահմանափակ
                      </span>
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">ինտերնետ</p>
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        33
                      </span>{" "}
                      Հեռուստալիք
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">Uplay Հարթակում</p>
                </div>
              </div>

              <div className="flex gap-[10px] shadow-[0px_0px_10px_0px_rgba(199,199,199,1)] w-[295px] h-[110px] rounded-[20px] m-[10px]">
                <div className="ml-[20px] mt-[40px]">
                  <img
                    className="w-[24px] h-[24px]"
                    src="public/roaming-prepaid.svg"
                    alt=""
                  />
                </div>
                <div className="mt-[30px]">
                  <p className="text-[20px]">
                    <b className="font-[bold]">
                      <span className="text-[#44b75d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[25px]">
                        200
                      </span>{" "}
                      մբ
                    </b>
                  </p>
                  <p className="text-[#6b7280] text-[13px]">
                    Ինտերնետ ռոումինգ
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between bg-[white] w-[310px] h-[130px] rounded-[20px] mt-[20px]">
              <div className="text-center ml-[20px] mt-[20px]">
                <p className="text-[#2e676d] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
                  <b className="font-[bold]">
                    <span className="text-[35px] text-[#000000]">5000</span>{" "}
                    <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="m-[30px]">
                <button className="bg-[url('../public/btn_bg.png')] w-[170px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
                  <b className="font-[bold]">Միանալ</b>
                </button>
              </div>
            </div>
          </div>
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

        <div className="flex justify-between p-[30px] mt-[150px] max-[1280px]:justify-around">
          <div className="flex flex-col justify-center items-center w-[250px] gap-[20px]">
            <img
              className="w-[150px] h-[300px] shadow-[0px_0px_100px_0px_rgba(255,255,255,1)] rounded-[20px]"
              src="public/iphone-17.png"
              alt=""
            />
            <h2 className="text-[white] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-[22px]">
              Iphone 17 Pro
            </h2>
            <p className="text-[white] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
              <b className="font-[bold] max-[1280px]:text-[25px]">612,900 ֏</b>
            </p>
            <button className="bg-[url('../public/btn_bg.png')] w-[200px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
              <b className="font-[bold]">Գնել</b>
            </button>
          </div>

          <div className="flex flex-col justify-center items-center w-[250px] gap-[20px]">
            <img
              className="w-[150px] h-[300px] shadow-[0px_0px_100px_0px_rgba(255,255,255,1)] rounded-[20px]"
              src="public/Honor.png"
              alt=""
            />
            <h2 className="text-[white] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-[22px]">
              Honor 400 Lite 5G
            </h2>
            <p className="text-[white] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
              <b className="font-[bold] max-[1280px]:text-[25px]">109,900 ֏</b>
            </p>
            <button className="bg-[url('../public/btn_bg.png')] w-[200px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
              <b className="font-[bold]">Գնել</b>
            </button>
          </div>

          <div className="flex flex-col justify-center items-center w-[250px] gap-[20px]">
            <img
              className="w-[150px] h-[300px] shadow-[0px_0px_100px_0px_rgba(255,255,255,1)] rounded-[20px]"
              src="public/S24.png"
              alt=""
            />
            <h2 className="text-[white] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-[22px]">
              Samsung Galaxy S24 5G
            </h2>
            <p className="text-[white] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
              <b className="font-[bold] max-[1280px]:text-[25px]">296,900 ֏</b>
            </p>
            <button className="bg-[url('../public/btn_bg.png')] w-[200px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
              <b className="font-[bold]">Գնել</b>
            </button>
          </div>

          <div className="flex flex-col justify-center items-center w-[250px] gap-[20px] max-[1280px]:hidden">
            <img
              className="w-[150px] h-[300px] shadow-[0px_0px_100px_0px_rgba(255,255,255,1)] rounded-[20px]"
              src="public/Motorola.png"
              alt=""
            />
            <h2 className="text-[white] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-[22px]">
              Motorola Moto G35
            </h2>
            <p className="text-[white] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[20px]">
              <b className="font-[bold]">55, 000 ֏</b>
            </p>
            <button className="bg-[url('../public/btn_bg.png')] w-[200px] h-[46px] border-[none] rounded-[10px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] text-[white]">
              <b className="font-[bold]">Գնել</b>
            </button>
          </div>
        </div>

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

        <div className="flex justify-center flex-col gap-[20px] items-center mt-[100px]">
          <div className="w-[1100px] bg-[#57b179] rounded-[10px] p-[10px] flex justify-between">
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">Ի՞նչ է 5G ցանցը</b>
              </p>
            </div>
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">+</b>
              </p>
            </div>
          </div>

          <div className="w-[1100px] bg-[linear-gradient(to_right,#0e352c,#2a6493)] rounded-[10px] flex justify-between p-[20px]">
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">
                  Ո՞ր սմարթֆոններն ունեն 5G հնարավորություն։
                </b>
              </p>
            </div>
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">+</b>
              </p>
            </div>
          </div>

          <div className="w-[1100px] bg-[#57b179] rounded-[10px] flex justify-between p-[20px]">
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">
                  Ո՞ր սակագնային պլանների բաժանորդները կարող են միանալ 5G
                  ցանցին:
                </b>
              </p>
            </div>
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">+</b>
              </p>
            </div>
          </div>

          <div className="w-[1100px] bg-[linear-gradient(to_right,#0e352c,#2a6493)] rounded-[10px] flex justify-between p-[20px]">
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">
                  Ո՞րն է 4G և 5G ցանցերի տարբերությունը։
                </b>
              </p>
            </div>
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">+</b>
              </p>
            </div>
          </div>

          <div className="w-[1100px] bg-[#57b179] rounded-[10px] flex justify-between p-[20px]">
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">
                  Անհրաժե՞շտ է արդյոք ունենալ հատուկ SIM քարտ 5G ցանցին միանալու
                  համար։
                </b>
              </p>
            </div>
            <div>
              <p className="text-[white] text-[25px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif]">
                <b className="font-[bold]">+</b>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FiveGMain;
