import "./RoamingMain.css";

function RoamingMain() {
  return (
    <>
      <div className="roamingDiv">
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
      </div>
    </>
  );
}

export default RoamingMain;
