import { MdPassword } from "react-icons/md";
import { FaUserCircle, FaPhoneAlt } from "react-icons/fa";
import { IoMailSharp } from "react-icons/io5";
import "./input.css";

type Props = {
  type: "password" | "mail" | "name" | "tel";
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function Input({ type, name, value, onChange }: Props) {
  const inputType =
    type === "password"
      ? "password"
      : type === "mail"
        ? "email"
        : type === "tel"
          ? "tel"
          : "text";

  const placeholder =
    type === "password"
      ? "Mot de passe"
      : type === "mail"
        ? "Mail"
        : type === "tel"
          ? "Téléphone"
          : "Nom d'utilisateur";

  return (
    <div className="input">
      <div className="icon">
        {type === "password" ? (
          <MdPassword />
        ) : type === "mail" ? (
          <IoMailSharp />
        ) : type === "name" ? (
          <FaUserCircle />
        ) : (
          <FaPhoneAlt />
        )}
      </div>

      <input
        type={inputType}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
      />
    </div>
  );
}

export default Input;
