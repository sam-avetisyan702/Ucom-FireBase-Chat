import "./FiveGFooter.css";

function FiveGFooter() {
  return (
    <>
      <footer>
        <div className="footerPart1">
          <div className="ftpt1Textes">
            <p className="callText">Զանգերի սպասարկում 24/7</p>
            <span className="phoneNumberText">
              <i className="fa-solid fa-phone greenIcon"></i>
              <p className="number">011 444 444, 444</p>
            </span>
            <p className="callText">
              Ucom ծառայությունների պայմանների և <br />
              սպասարկման վերաբերյալ կարող եք դիմել <br />
              հետևյալ էլ․ հասցեով՝
            </p>
            <span className="phoneNumberText">
              <i className="fa-regular fa-envelope greenIcon"></i>
              <p className="number">444@ucom.am</p>
            </span>
            <p className="callText">
              Գլխամասային գրասենյակ ներկայացման <br />
              ենթակա բոլոր հարցերով կարող եք դիմել <br />
              հետևյալ էլ․ հասցեով՝
            </p>
            <span className="phoneNumberText">
              <i className="fa-regular fa-envelope greenIcon"></i>
              <p className="number">info@ucom.am</p>
            </span>
            <p className="callText">Մենք այստեղ ենք</p>
            <span className="phoneNumberText">
              <i className="fa-solid fa-location-dot greenIcon"></i>
              <p className="number">Սպասարկման կենտրոններ</p>
            </span>
          </div>
        </div>
        <div className="footerpart2">
          <div className="ftpt2Textes">
            <p className="setionsTextes">
              Ucom ընկերություն <br />
              <br />
              Ucom-ի մասին <br />
              <br />
              Ucom-ի ղեկավարները <br />
              <br />
              Կորպորատիվ կառավարում <br />
              <br />
              Նորությունների արխիվ <br />
              <br />
              Գնումներ <br />
              <br />
              Աշխատանք <br />
              <br />
              Հաշվետվություններ <br />
              <br />
              Գործարար էթիկա և համապատասխանություն <br />
            </p>
          </div>
        </div>
        <div className="footerpart3">
          <div className="ftpt2Textes">
            <p className="setionsTextes">
              Օգնություն <br />
              <br />
              Հետադարձ կապ <br />
              <br />
              Ucom սպասարկման կենտրոններ <br />
              <br />
              Օգտակար հեռախոսահամարներ
            </p>
          </div>
        </div>
        <div className="footerpart4">
          <div className="ftpt2Textes">
            <p className="setionsTextes">
              Տեղեկատվություն <br />
              <br />
              Հայտարարություններ <br />
              <br />
              Անհրաժեշտ փաստաթղթեր
              <br />
              <br />
              Ընդհանուր դրույթներ և պայմաններ
              <br />
              <br />
              Անձնական տվյալների մշակման քաղաքականություն
              <br />
              <br />
              Ծածկույթ
              <br />
              <br />
              ISO 9001 Սերտիֆիկատ
              <br />
              <br />
              ISO 27001 Սերտիֆիկատ
              <br />
              <br />
              ISO 37001 Սերտիֆիկատ
              <br />
              <br />
              ISO 37301 Սերտիֆիկատ
              <br />
              <br />
              Պրոֆիլակտիկ (պահպանման) աշխատանքներ, խափանումներ
              <br />
              <br />
              Պաշտպանություն խարդախություններից
              <br />
              <br />
              Արխիվ
            </p>
          </div>
        </div>
        <div className="footerpart5">
          <div className="appsDiv">
            <div className="app">
              <img src="/ucom.png" alt="" className="ucomAppLogo" />
              <p className="appText">
                <b>Ucom հավելված</b> <br />
                Android-ի և iOS-ի համար
              </p>
              <img src="/QR.jpg" alt="" className="qr" />
            </div>
            <div className="ggPlandAppSt">
              <img src="/GooglePlay.svg" alt="" className="googlePlayImg" />
              <img src="/AppStore.svg" alt="" className="googlePlayImg" />
            </div>
            <div className="icons">
              <img src="/blackIcon.png" alt="" className="iconsImgs" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default FiveGFooter;
