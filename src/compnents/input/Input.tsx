import { MdPassword } from "react-icons/md";
import { FaUserCircle, FaPhoneAlt } from "react-icons/fa";
import { IoMailSharp } from "react-icons/io5";
import "./input.css";
type Props = {
  type: "password" | "mail" | "name" | "tel";
};

function Input(props: Props) {
  return (
    <div className="input">
      <div className="icon">
        {props.type === "password" ? (
          <MdPassword />
        ) : props.type === "mail" ? (
          <IoMailSharp />
        ) : props.type === "name" ? (
          <FaUserCircle />
        ) : (
          <FaPhoneAlt />
        )}
      </div>

      <input
        type={props.type}
        placeholder={
          props.type === "password"
            ? "Mot de passe"
            : props.type === "mail"
              ? "Mail"
              : "Nom d'utilisateur"
        }
        required
      />
    </div>
  );
}

export default Input;
