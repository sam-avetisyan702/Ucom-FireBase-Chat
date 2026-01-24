import "./ForHome.css";
import GlobalHeader from "../GlobalHeader/GlobalHeader";
import ForHomeMain from "./ForHomeComponents/ForHomeMain/ForHomeMain";
import GlobalFooter from "../GlobalFooter/GlobalFooter";

function ForHome() {
  return (
    <>
      <GlobalHeader />
      <ForHomeMain/>
      <GlobalFooter/>
    </>
  );
}

export default ForHome;
