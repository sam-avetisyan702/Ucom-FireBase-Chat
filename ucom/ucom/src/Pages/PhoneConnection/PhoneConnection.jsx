import "./PhoneConnection.css";
import GlobalHeader from "../GlobalHeader/GlobalHeader";
import PhoneConnectionMain from "./PhoneConnectionComponents/PhoneConnectionMain/PhoneConnectionMain";
import PhoneConnectionFooter from "./PhoneConnectionComponents/PhoneConnectionFooter/PhoneConnectionFooter";

function PhoneConnection() {
  return (
    <>
      <GlobalHeader />
      <PhoneConnectionMain/>
      <PhoneConnectionFooter/>
    </>
  );
}

export default PhoneConnection;
