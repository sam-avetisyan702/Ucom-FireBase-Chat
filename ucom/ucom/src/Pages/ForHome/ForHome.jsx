import "./ForHome.css";
import GlobalHeader from "../GlobalHeader/GlobalHeader";
import ForHomeMain from "./ForHomeComponents/ForHomeMain/ForHomeMain";
import ForHomeFooter from "./ForHomeComponents/ForHomeFooter/ForHomeFooter";

function ForHome() {
  return (
    <>
      <GlobalHeader />
      <ForHomeMain/>
      <ForHomeFooter/>
    </>
  );
}

export default ForHome;
