import "./HomeHeader.css";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

function GlobalHeader() {
  const location = useLocation();
  const isDarkPage = location.pathname === '/fiveg';

  useEffect(() => {
    // Body-ի background փոխել
    if (isDarkPage) {
      document.body.style.backgroundColor = 'black';
    } else {
      document.body.style.backgroundColor = 'white';
    }
    
    return () => {
      document.body.style.backgroundColor = 'white';
    };
  }, [isDarkPage]);

  return (
    <>
      <div className={`topHeader ${isDarkPage ? 'dark' : 'light'}`}>
        <div className="top-part1">
          <div className="part1-textes">
            <p className="textes span1">Անհատներ</p>
            <p className="textes">Բիզնես</p>
          </div>
        </div>
        <div className="top-part2">
          <div className="phoneNumber">
            <i className="fa-solid fa-phone icon"></i>
            <p className="phoneNumberText">444 | 011 444 444</p>
          </div>
          <div className="help">
            <i className="fa-solid fa-question"></i>
            <p className="helpText">Օգնություն</p>
          </div>
          <div className="entry">
            <p className="entryText">Մուտք</p>
            <i className="fa-solid fa-angle-down icon"></i>
          </div>
          <div className="lang">
            <i className="fa-solid fa-globe icon"></i>
            <p className="reg">Հայ</p>
            <i className="fa-solid fa-angle-down icon"></i>
          </div>
        </div>
      </div>

      <div className={`bottomHeader ${isDarkPage ? 'dark' : 'light'}`}>
        <div className="bottom-part1">
          <div className="logoDiv">
            <img id="logo" src="/logo.svg" alt="logo" />
          </div>
          <div className="bottom-part1-textes">
            <div className="forHome">
              <Link to="/forhome" className="forHomeTextes">
                Տան համար
              </Link>
              <i className="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="mobileConnection">
              <Link to="/phoneconnection" className="mobileConnectionTextes">
                Շարժական կապ
              </Link>
              <i className="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="roaming">
              <Link to="/roaming" className="roumingTextes">
                Ռոումինգ
              </Link>
            </div>
            <div className="div5G">
              <Link to="/fiveg" className="text5G">
                5G ցանց <span className="smallGreen">Նոր</span>
              </Link>
            </div>
            <div className="uplay">
              <a href="#" className="text5G">
                Uplay <span className="smallGreen">Նոր</span>
              </a>
            </div>
          </div>
        </div>
        <div className="bottom-part2">
          <i className="fa-solid fa-magnifying-glass"></i>
          <div className="onlineShopping">
            <i className="fa-solid fa-cart-shopping"></i>
            <p className="onlineTextes">Առցանց խանութ</p>
          </div>
          <div className="pay">
            <i className="fa-solid fa-wallet"></i>
            <p className="payText">Վճարել</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default GlobalHeader;