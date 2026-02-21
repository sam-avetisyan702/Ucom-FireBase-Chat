import React from "react";
import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebaseConfig";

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
  const adImgData = [
    { id: 1, img: "/iphone17.webp", alt: "iPhone 17", class: "active-card" },
    { id: 2, img: "/honor.webp", alt: "Honor Phone", class: "active-card" },
    {
      id: 3,
      img: "/applewatch.webp",
      alt: "Apple Watch",
      class: "active-card",
    },
    { id: 4, img: "/star.webp", alt: "Star Card", class: "active-card" },
  ];
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const productsRef = ref(db, "adImages");

    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const firstKey = Object.keys(data)[0];
        const arr = data[firstKey];
        setProducts(arr);
      } else {
        setProducts([]);
      }
    });
  }, []);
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
              {products.map((item, index) => (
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
            <div className="w-[331px] rounded-[20px] transition-all duration-300 p-[10px] hover:shadow-[0px_0px_20px_0px_rgba(0,0,0,0.5)] max-[1263px]:hidden">
              <h2 className="h-[30px] text-[white] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] bg-[#6dbd11] rounded-t-[20px] rounded-b-none color-white p-[30px] flex items-center text-[white]">
                Level Up+ 3000
              </h2>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-earth-africa text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>30 ԳԲ</b>
                  </span>{" "}
                  ինտերնետ
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-mobile text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>1500</b>
                  </span>{" "}
                  րոպե
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-regular fa-comment text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>300</b>
                  </span>{" "}
                  SMS
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <img src="/uplay.png" alt="" className="w-[30px] h-[30px]" />
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>35</b>
                  </span>{" "}
                  հեռուստաալիք՝ <br />
                  <span className="text-[#6dbd11]">Uplay հարթակում</span>
                </p>
              </div>
              <div className="priceandButtonDiv mt-[155px]">
                <div className="flex justify-between p-[10px]">
                  <h1 className="text-[2em] font-bold">3 000֏</h1>
                  <p className="mt-[15px] text-gray-500 font-bold">Ավելին</p>
                </div>
                <div className="flex justify-center">
                  <button className="w-[300px] h-[60px] text-[white] border-none rounded-[20px] bg-[#7ce00b] text-[18px] transition-all duration-300 hover:bg-[#91ff14]">
                    <b>Միանալ</b>
                  </button>
                </div>
              </div>
            </div>

            <div className="w-[331px] rounded-[20px] transition-all duration-300 p-[10px] hover:shadow-[0px_0px_20px_0px_rgba(0,0,0,0.5)] max-[1252px]:w-[400px] max-[1106px]:hidden">
              <h2 className="h-[30px] text-[white] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] bg-[#6dbd11] rounded-t-[20px] rounded-b-none p-[30px] flex items-center text-[white]">
                Level Up+ 4000
              </h2>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-earth-africa text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>Անսահմանափակ</b>
                  </span>{" "}
                  ինտերնետ
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-mobile text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>700</b>
                  </span>{" "}
                  րոպե
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-regular fa-comment text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>300</b>
                  </span>{" "}
                  SMS
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <img src="/uplay.png" alt="" className="w-[30px] h-[30px]" />
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>35</b>
                  </span>{" "}
                  հեռուստաալիք՝ <br />
                  <span className="text-[#6dbd11]">Uplay հարթակում</span>
                </p>
              </div>
              <div className="mt-[130px]">
                <div className="flex justify-between p-[10px]">
                  <h1 className="text-[2em] font-bold">4 000֏</h1>
                  <p className="mt-[15px] text-gray-500 font-bold">Ավելին</p>
                </div>
                <div className="flex justify-center">
                  <button className="w-[300px] h-[60px] text-[white] border-none rounded-[20px] bg-[#7ce00b] text-[18px] transition-all duration-300 hover:bg-[#91ff14] max-[1252px]:w-[400px]">
                    <b>Միանալ</b>
                  </button>
                </div>
              </div>
            </div>

            <div className="w-[331px] rounded-[20px] transition-all duration-300 p-[10px] hover:shadow-[0px_0px_20px_0px_rgba(0,0,0,0.5)] max-[1252px]:w-[400px] max-[1208px]:w-[400px]">
              <h2 className="h-[30px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] bg-[#6dbd11] rounded-t-[20px] rounded-b-none p-[30px] text-[white] flex items-center text-[white]">
                Level Up+ 5000
              </h2>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-earth-africa text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>Անսահմանափակ</b>
                  </span>{" "}
                  ինտերնետ
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-mobile text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>3000</b>
                  </span>{" "}
                  րոպե
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-regular fa-comment text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>1000</b>
                  </span>{" "}
                  SMS
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-wifi text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>200մբ</b>
                  </span>{" "}
                  ռոումինգում
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <img src="/uplay.png" alt="" className="w-[30px] h-[30px]" />
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>35</b>
                  </span>{" "}
                  հեռուստաալիք՝ <br />
                  <span className="text-[#6dbd11]">Uplay հարթակում</span>
                </p>
              </div>
              <div className="relative bottom-[25px]">
                <div className="mt-[120px]">
                  <div className="flex justify-between p-[10px]">
                    <h1 className="text-[2em] font-bold">5 000֏</h1>

                    <p className="mt-[15px] text-gray-500 font-bold">Ավելին</p>
                  </div>
                  <div className="flex justify-center">
                    <button className="w-[300px] h-[60px] text-[white] border-none rounded-[20px] bg-[#7ce00b] text-[18px] transition-all duration-300 hover:bg-[#91ff14] max-[1252px]:w-[400px] max-[1106px]:w-[400px]">
                      <b>Միանալ</b>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[331px] rounded-[20px] transition-all duration-300 p-[10px] hover:shadow-[0px_0px_20px_0px_rgba(0,0,0,0.5)] max-[1208px]:w-[400px] max-[1252px]:w-[400px] max-[1106px]:w-[400px]">
              <h2 className="h-[30px] font-['Franklin_Gothic_Medium','Arial_Narrow',Arial,sans-serif] bg-[#6dbd11] rounded-t-[20px] rounded-b-none p-[30px] text-[white] flex items-center text-[white]">
                Level Up+ 12500
              </h2>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-earth-africa text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>Super Wi-Fi սարք</b>
                  </span>
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-regular fa-house text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>400 Մբ/վ</b>
                  </span>{" "}
                  տան ինտերնետ
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <img src="/uplay.png" alt="" className="w-[30px] h-[30px]" />
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>200+</b>
                  </span>{" "}
                  հեռուստաալիք՝ <br />
                  <span className="text-[#6dbd11]">Uplay հարթակում</span>
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-ticket text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>Անվճար</b>
                  </span>{" "}
                  Premium WiFi Plus սարք, <br /> Smart TV box
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-regular fa-comment text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>1000</b>
                  </span>{" "}
                  SMS
                </p>
              </div>
              <div className="flex gap-[10px] m-[10px] text-[20px]">
                <i className="fa-solid fa-mobile text-[#6dbd11] text-[20px]"></i>
                <p className="text-gray-500">
                  <span className="text-black">
                    <b>3000</b>
                  </span>{" "}
                  րոպե
                </p>
              </div>
              <div className="flex justify-between p-[10px] mt-[30px]">
                <h1 className="text-[2em] font-bold">12 500֏</h1>
                <p className="mt-[15px] text-gray-500 font-bold">Ավելին</p>
              </div>
              <div className="flex justify-center">
                <button className="w-[300px] h-[60px] text-[white] border-none rounded-[20px] bg-[#7ce00b] text-[18px] transition-all duration-300 hover:bg-[#91ff14] max-[1252px]:w-[400px] max-[1106px]:w-[400px]">
                  <b>Միանալ</b>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-[50px]">
          <h1 className="text-[2em] font-bold text-center">
            Դարձեք Ucom-ի բաժանորդ Ձեր հեռախոսահամարով
          </h1>
        </div>

        <div className="flex justify-evenly mt-[40px] max-[1161px]:w-[1300px] justify-center">
          <div className="flex justify-evenly gap-[20px] p-[8px] max-[1165px]:w-[1366px] justify-evenly">
            <div className="w-[431px] h-[266px] border border-gray-200 rounded-[20px] p-10 flex flex-col items-start bg-white shadow-sm max-[1170px]:w-[400px]">
              <div className="text-[28px] ml-[20px] mt-[20px] rounded-[100%] bg-[#f2f2f2] w-[50px] h-[50px] flex items-center justify-center font-medium">
                1
              </div>
              <p className="mt-6 text-[20px] leading-tight text-[#1a1a1a]">
                <span className="m-[20px]">Լրացրեք դիմում հայտը</span>
              </p>
            </div>

            <div className="w-[431px] h-[266px] border border-gray-200 rounded-[20px] p-10 flex flex-col items-start bg-white shadow-sm max-[1170px]:w-[400px]">
              <div className="text-[28px] ml-[20px] mt-[20px] rounded-full bg-[#f2f2f2] w-[50px] h-[50px] flex items-center justify-center font-medium">
                2
              </div>
              <p className="mt-6 text-[20px] ml-[20px] leading-tight text-[#1a1a1a]">
                <span className="font-bold">
                  1 աշխատանքային օրվա ընթացքում Ձեր հեռախոսահամարը կտեղափոխվի
                  Ucom ցանց
                </span>
              </p>
            </div>
            <div className="w-[431px] h-[266px] border border-gray-200 rounded-[20px] p-10 flex flex-col items-start bg-white shadow-sm max-[1170px]:w-[400px]">
              <div className="text-[28px] ml-[20px] mt-[20px] rounded-full bg-[#f2f2f2] w-[50px] h-[50px] flex items-center justify-center font-medium">
                3
              </div>
              <p className="mt-6 text-[20px] ml-[20px] leading-tight text-[#1a1a1a]">
                <span className="font-bold">
                  Տեղադրեք քարտը հեռախոսի մեջ և վայելեք շփումը
                </span>
              </p>
            </div>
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
              <div className="flex w-[657px] h-[236px] justify-between rounded-[20px] transition-all duration-300 border-2 border-white m-[10px] hover:shadow-[0px_0px_5px_0px_rgba(0,0,0,0.2)] hover:border-[#7ce00b] max-[1190px]:h-[300px]">
                <div className="flex flex-col justify-center ml-[40px]">
                  <h2 className="mb-[10px] text-[1.5em] font-bold">
                    Ընտանիքի համար
                  </h2>
                  <p className="text-gray-500 text-[13px]">
                    Տան ինտերնետ, բջջային ծառայություններ և TV
                  </p>
                </div>
                <div className="flex justify-end relative right-[-10px] bottom-[10px]">
                  <img
                    src="/house.png"
                    className="w-[327px] h-[232px] m-[10px] rounded-[20px]  max-[1190px]:relative top-[65px]"
                    alt="Ընտանիքի համար"
                  />
                </div>
              </div>
              <div className="flex w-[657px] h-[236px] justify-between rounded-[20px] transition-all duration-300 border-2 border-white m-[10px] hover:shadow-[0px_0px_5px_0px_rgba(0,0,0,0.2)] hover:border-[#7ce00b] max-[1190px]:h-[300px]">
                <div className="flex flex-col justify-center ml-[40px]">
                  <h2 className="mb-[10px] text-[1.5em] font-bold">
                    Անհատների համար
                  </h2>
                  <p className="text-gray-500 text-[13px]">
                    Փաթեթներ (ինտերնետ, զանգեր և SMS)
                  </p>
                </div>
                <div className="flex justify-end relative right-[-10px] bottom-[10px]">
                  <img
                    src="/personal.png"
                    className="w-[327px] h-[232px] m-[10px] rounded-[20px] max-[1190px]:relative top-[65px]"
                    alt="Անհատների համար"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <h1 className="ml-[20px] text-[2em] font-bold mt-10">Նորություններ</h1>

        <div className="flex justify-center mt-[40px] mb-[10px] max-[1274px]:w-[1350px]">
          <div className="newsCard flex flex-col justify-center items-center">
            <img
              src="/geo.webp"
              alt=""
              className="w-[431px] h-[288px] rounded-[20px] max-[1338px]:w-[400px]"
            />
            <p className="text-gray-500 mt-[20px] mr-[250px]">
              Դեկտեմբեր 26, 2025
            </p>
            <p className="mt-[10px] max-w-[431px] ml-[20px]">
              Վերաբացվեց Ucom-ի վաճառքի և սպասարկման կենտրոնը Տիգրան Մեծի
              պողոտայում
            </p>
          </div>
          <div className="newsCard flex flex-col justify-center items-center">
            <img
              src="/smart.webp"
              alt=""
              className="w-[431px] h-[288px] rounded-[20px] max-[1338px]:w-[400px] height-[300px]"
            />
            <p className="text-gray-500 mt-[20px] mr-[250px]">
              Դեկտեմբեր 19, 2025
            </p>
            <p className="mt-[10px] max-w-[431px] ml-[30px]">
              Ucom-ի աջակցությամբ «Արևորդի» ՀԿ-ն իրականացնում է «Խելացի
              թռչնադիտարկում» կրթական ծրագիրը
            </p>
          </div>
          <div className="newsCard flex flex-col justify-center items-center">
            <img
              src="/5G.webp"
              alt=""
              className="w-[431px] h-[288px] rounded-[20px] max-[1338px]:w-[400px]"
            />
            <p className="text-gray-500 mt-[20px] mr-[250px]">
              Դեկտեմբեր 16, 2025
            </p>
            <p className="mt-[10px] max-w-[431px] ml-[30px]">
              Ամենալայն 5G ծածկույթի ապահովում, Uplay հարթակի գործարկում,
              Cerillion-ի ներդնում․ Ucom-ն ամփոփում է 2025 թվականը
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default HomeMain;
