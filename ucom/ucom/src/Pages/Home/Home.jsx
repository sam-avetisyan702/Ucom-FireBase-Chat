import GlobalHeader from "../../Componnents/GlobalHeader";
import HomeMain from "../../Componnents/HomeMain";
import GlobalFooter from "../../Componnents/GlobalFooter";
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
