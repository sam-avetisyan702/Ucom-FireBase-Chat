import "./Home.css";
import HomeHeader from "./HomeComponents/HomeHeader/HomeHeader";
import HomeMain from "./HomeComponents/HomeMain/HomeMain";
import HomeFooter from "./HomeComponents/HomeFooter/HomeFooter";

function Home() {
  return (
    <>
      <div className="home-page">
        <HomeHeader />
        <HomeMain />
        <HomeFooter />
      </div>
    </>
  );
}

export default Home;
