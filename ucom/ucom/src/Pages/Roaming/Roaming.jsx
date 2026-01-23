import "./Roaming.css";
import GlobalHeader from "../GlobalHeader/GlobalHeader";
import RoamingMain from "./RoamingComponnets/RoamingMain/RoamingMain";
import RoamingFooter from "./RoamingComponnets/RoamingFooter/RoamingFooter";

function Roaming() {
  return (
    <>
      <GlobalHeader/>
      <RoamingMain />
      <RoamingFooter/>
    </>
  );
}

export default Roaming;
