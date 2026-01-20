import "./FiveGMain.css";

function FiveGMain() {
  return (
    <>
      <div className="content">
        <div className="part1">
          <img id="logo5G" src="public/logo_5g.svg" alt="" />
          <p className="tryText">ՓՈՐՁԻՐ ԱՊԱԳԱՆ</p>
        </div>
        <div className="part2">
          <img id="greenObject" src="public/greenObject.svg" alt="" />
          <img className="left5G" src="public/leftG.png" alt="" />
          <img className="right5G" src="public/right5G.png" alt="" />
        </div>
        <div className="advantages">
          <img src="public/logo_5g.svg" alt="" />
          <p className="avantagesText">ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐ</p>
        </div>
        <div className="cardsDiv">
          <div className="cards5G">
            <div className="card5G">
              <img className="cardImg" src="public/racket.png" alt="" />
              <h2 className="title5G">
                <b>ԱՎԵԼԻ ԱՐԱԳ</b>
              </h2>
              <p className="text5G">
                <b>Մինչև 3x ավելի արագ, քան 4G-ն</b>
              </p>
            </div>
            <div className="card5G">
              <img className="cardImg" src="public/star2.png" alt="" />
              <h2 className="title5G">
                <b>ԱՎԵԼԻ ՀԶՈՐ</b>
              </h2>
              <p className="text5G">
                <b>
                  Հուսալի կապ, նույնիսկ երբ բոլորը
                  <br />
                  միաժամանակ առցանց են
                </b>
              </p>
            </div>
            <div className="card5G">
              <img className="cardImg" src="public/layer.png" alt="" />
              <h2 className="title5G">
                <b>ՆՈՐԱՐԱՐ</b>
              </h2>
              <p className="text5G">
                <b>
                  Նորարար լուծումներ,
                  <br /> հեղափոխական
                  <br /> հնարավորություններ
                </b>
              </p>
            </div>
          </div>
        </div>
        <div className="speedDatchik">
          <img id="speed" src="public/speedDatchik.png" alt="" />
        </div>
        <div className="info5G">
          <p className="infoTitle">
            ԱՄԵՆԱԼԱՅՆ ԱՄԵՆԱԼԱՅՆ ԾԱԾԿՈՒՅԹԸ <br /> ՀԱՅԱՍՏԱՆՈՒՄ
          </p>
          <p className="infoText">ՀԱՍԱՆԵԼԻ ԲՆԱԿՉՈՒԹՅԱՆ 94%-ԻՆ</p>
        </div>
        <div className="mapDiv">
          <iframe
            id="map"
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d168905.1092192414!2d44.52873320117184!3d40.18877748110166!3m2!1i1024!2i768!4f13.1!5e1!3m2!1shy!2sus!4v1767539127861!5m2!1shy!2sus"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className="cards5G2">
          <div className="title">
            <p className="try5GTitle">Փորձիր</p>
            <img className="whiteLogo" src="public/whiteLogo5G.svg" alt="" />
            <p className="try5GTitle">ինտերնետը*</p>
          </div>
        </div>
        <div className="buttons">
          <button className="prePaidBtn">
            <b>Կանխավճարային</b>
          </button>
          <button className="postPaidBtn">
            <b>Հետվճարային</b>
          </button>
          <button className="specialPaidBtn">
            <b>Հատուկ մարզային</b>
          </button>
        </div>
        <div className="levelUpCards">
          <div className="levelUpCard">
            <div className="cardPart1">
              <div className="cardTitle">
                <img
                  className="levelUpImg"
                  src="public/levelup-2500.svg"
                  alt=""
                />
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/phone.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">1000</span> րոպե
                    </b>
                  </p>
                  <img className="flags" src="public/flags.svg" alt="" />
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/planet.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">20</span> ԳԲ ինտերնետ
                    </b>
                  </p>
                  <img className="flags" src="public/apps.svg" alt="" />
                  <p className="grayText">Անվճար հավելվածներ</p>
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img
                    className="iconImg"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">33</span> Հեռուստալիք
                    </b>
                  </p>
                  <p className="grayText">Uplay Հարթակում</p>
                </div>
              </div>
            </div>
            <div className="cardPart2">
              <div className="cardBottomPart1">
                <p className="priceText">
                  <b>
                    <span className="priceSpan">2500</span> <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="cardBottomPart2">
                <button className="joinBtn">
                  <b>Միանալ</b>
                </button>
              </div>
            </div>
          </div>

          <div className="levelUpCard">
            <div className="cardPart1">
              <div className="cardTitle">
                <img
                  className="levelUpImg"
                  src="public/levelup-3000.svg"
                  alt=""
                />
                <img className="smallStar" src="public/smallStar.webp" alt="" />
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/phone.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">1500</span> րոպե
                    </b>
                  </p>
                  <img className="flags" src="public/flags.svg" alt="" />
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/planet.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">30</span> ԳԲ ինտերնետ
                    </b>
                  </p>
                  <img className="flags" src="public/apps2.svg" alt="" />
                  <p className="grayText">Անվճար հավելվածներ</p>
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img
                    className="iconImg"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">33</span> Հեռուստալիք
                    </b>
                  </p>
                  <p className="grayText">Uplay Հարթակում</p>
                </div>
              </div>
            </div>
            <div className="cardPart2">
              <div className="cardBottomPart1">
                <p className="priceText">
                  <b>
                    <span className="priceSpan">3000</span> <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="cardBottomPart2">
                <button className="joinBtn">
                  <b>Միանալ</b>
                </button>
              </div>
            </div>
          </div>

          <div className="levelUpCard">
            <div className="cardPart1">
              <div className="cardTitle">
                <img
                  className="levelUpImg"
                  src="public/levelup-4000.svg"
                  alt=""
                />
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/phone.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">500</span> րոպե
                    </b>
                  </p>
                  <img className="flags" src="public/flags.svg" alt="" />
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/planet.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">Անսահմանափակ</span>
                    </b>
                  </p>
                  <p className="grayText">ինտերնետ</p>
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img
                    className="iconImg"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">33</span> Հեռուստալիք
                    </b>
                  </p>
                  <p className="grayText">Uplay Հարթակում</p>
                </div>
              </div>
            </div>
            <div className="cardPart2">
              <div className="cardBottomPart1">
                <p className="priceText">
                  <b>
                    <span className="priceSpan">4000</span> <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="cardBottomPart2">
                <button className="joinBtn">
                  <b>Միանալ</b>
                </button>
              </div>
            </div>
          </div>

          <div className="levelUpCard">
            <div className="cardPart1">
              <div className="cardTitle">
                <img
                  className="levelUpImg"
                  src="public/levelup-5000.svg"
                  alt=""
                />
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/phone.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">3000</span> րոպե
                    </b>
                  </p>
                  <img className="flags" src="public/flags.svg" alt="" />
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img className="iconImg" src="public/planet.svg" alt="" />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">Անսահմանափակ</span>
                    </b>
                  </p>
                  <p className="grayText">ինտերնետ</p>
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img
                    className="iconImg"
                    src="public/uplayGreenLogo.svg"
                    alt=""
                  />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">33</span> Հեռուստալիք
                    </b>
                  </p>
                  <p className="grayText">Uplay Հարթակում</p>
                </div>
              </div>
              <div className="iconText">
                <div className="iconTextPart1">
                  <img
                    className="iconImg"
                    src="public/roaming-prepaid.svg"
                    alt=""
                  />
                </div>
                <div className="iconTextPart2">
                  <p className="minute">
                    <b>
                      <span className="minuteNum">200</span> մբ
                    </b>
                  </p>
                  <p className="grayText">Ինտերնետ ռոումինգ</p>
                </div>
              </div>
            </div>
            <div className="cardPart2">
              <div className="cardBottomPart1">
                <p className="priceText">
                  <b>
                    <span className="priceSpan">5000</span> <br /> ֏/ամիս
                  </b>
                </p>
              </div>
              <div className="cardBottomPart2">
                <button className="joinBtn">
                  <b>Միանալ</b>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="bigTitle5G">
          <div className="titlePart1">
            <img src="public/whiteLogo5G.svg" alt="" />
            <p className="bigTitleText">ՍՄԱՐԹՖՈՆՆԵՐ</p>
          </div>
          <div className="titlePart2">
            <p className="smallTitleText">
              Գնիր քո նոր 5G սմարթֆոնը մեր{" "}
              <ins>
                <b>օնլայն խանութից</b>
              </ins>
            </p>
          </div>
        </div>
        <div className="phoneCards">
          <div className="phoneCard">
            <img className="phoneImg" src="public/iphone-17.png" alt="" />
            <h2 className="phoneName">Iphone 17 Pro</h2>
            <p className="phonePrice">
              <b>612,900 ֏</b>
            </p>
            <button className="payBtn">
              <b>Գնել</b>
            </button>
          </div>

          <div className="phoneCard">
            <img className="phoneImg" src="public/Honor.png" alt="" />
            <h2 className="phoneName">Honor 400 Lite 5G</h2>
            <p className="phonePrice">
              <b>109,900 ֏</b>
            </p>
            <button className="payBtn">
              <b>Գնել</b>
            </button>
          </div>

          <div className="phoneCard">
            <img className="phoneImg" src="public/S24.png" alt="" />
            <h2 className="phoneName">Samsung Galaxy S24 5G</h2>
            <p className="phonePrice">
              <b>296,900 ֏</b>
            </p>
            <button className="payBtn">
              <b>Գնել</b>
            </button>
          </div>

          <div className="phoneCard">
            <img className="phoneImg" src="public/Motorola.png" alt="" />
            <h2 className="phoneName">Motorola Moto G35</h2>
            <p className="phonePrice">
              <b>55, 000 ֏</b>
            </p>
            <button className="payBtn">
              <b>Գնել</b>
            </button>
          </div>
        </div>
        <div className="ad5G">
          <div className="bigTitlePart1">
            <img src="public/logo_5g.svg" alt="" />
          </div>
          <div className="bigTitlePart2">
            <h1 className="whiteTitle">Փորձիր 5-րդ սերնդի օպերատորին</h1>
            <h1 className="whiteTitle2">Արի Ucom` քո համարով</h1>
            <button className="joinBtn2">
              <b>Միանալ</b>
            </button>
          </div>
        </div>
        <div className="howConnect5GDiv">
          <div className="connectTitle">
            <h1 className="title1">ԻՆՉՊԵ՞Ս ՄԻԱՆԱԼ</h1>
            <img className="smallLogo5G" src="public/5Glogo.svg" alt="" />
            <h1 className="title1">ՑԱՆՑԻՆ</h1>
          </div>
          <h1 className="smallTitle">
            5G ցանցին միանալու համար պարզապես թարմացրու
            <br /> սմարթֆոնիդ կարգավորումները
          </h1>
        </div>
        <div className="activationSteps">
          <div className="steps">
            <div className="stepPart1">
              <img className="stepPhone" src="public/stepImg.png" alt="" />
            </div>
            <div className="stepTextes">
              <img src="public/steps.png" alt="" />
            </div>
          </div>
        </div>
        <div className="faqDivs">
          <div className="faqCard">
            <div className="faqPart1">
              <p className="faqText">
                <b>Ի՞նչ է 5G ցանցը</b>
              </p>
            </div>
            <div className="faqPart2">
              <p className="faqText">
                <b>+</b>
              </p>
            </div>
          </div>
          <div className="faqCard2">
            <div className="faqPart1">
              <p className="faqText">
                <b>Ո՞ր սմարթֆոններն ունեն 5G հնարավորություն։</b>
              </p>
            </div>
            <div className="faqPart2">
              <p className="faqText">
                <b>+</b>
              </p>
            </div>
          </div>
          <div className="faqCard">
            <div className="faqPart1">
              <p className="faqText">
                <b>
                  Ո՞ր սակագնային պլանների բաժանորդները կարող են միանալ 5G
                  ցանցին:
                </b>
              </p>
            </div>
            <div className="faqPart2">
              <p className="faqText">
                <b>+</b>
              </p>
            </div>
          </div>
          <div className="faqCard2">
            <div className="faqPart1">
              <p className="faqText">
                <b>Ո՞րն է 4G և 5G ցանցերի տարբերությունը։</b>
              </p>
            </div>
            <div className="faqPart2">
              <p className="faqText">
                <b>+</b>
              </p>
            </div>
          </div>
          <div className="faqCard">
            <div className="faqPart1">
              <p className="faqText">
                <b>
                  Անհրաժե՞շտ է արդյոք ունենալ հատուկ SIM քարտ 5G ցանցին միանալու
                  համար։
                </b>
              </p>
            </div>
            <div className="faqPart2">
              <p className="faqText">
                <b>+</b>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FiveGMain;
