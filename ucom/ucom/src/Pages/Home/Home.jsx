import "./Home.css";
import GlobalHeader from "../GlobalHeader/GlobalHeader";
import HomeMain from "./HomeComponents/HomeMain/HomeMain";
import GlobalFooter from "../GlobalFooter/GlobalFooter";
function Home() {
  return (
    <>
      <div className="home-page">
        <GlobalHeader />
        <HomeMain />
        <GlobalFooter />
      </div>
    </>
  );
}

export default Home;
