import "./Home.css";
import GlobalHeader from "../GlobalHeader/GlobalHeader";
import HomeMain from "./HomeComponents/HomeMain/HomeMain";
import HomeFooter from "./HomeComponents/HomeFooter/HomeFooter";

function Home() {
  return (
    <>
      <div className="home-page">
        <GlobalHeader />
        <HomeMain />
        <HomeFooter />
      </div>
    </>
  );
}

export default Home;
