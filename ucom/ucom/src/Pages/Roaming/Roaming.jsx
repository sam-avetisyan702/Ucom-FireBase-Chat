import "./Roaming.css";
import RoamingHeader from "./RoamingComponnets/RoamingHeader/RoamingHeader";
import RoamingMain from "./RoamingComponnets/RoamingMain/RoamingMain";
import RoamingFooter from "./RoamingComponnets/RoamingFooter/RoamingFooter";

function Roaming() {
  return (
    <>
      <RoamingHeader />
      <RoamingMain />
      <RoamingFooter/>
    </>
  );
}

export default Roaming;
