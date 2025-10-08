import { useRef, useState } from "react";
import "./Contact.css";
import emailjs from "@emailjs/browser";

import { useContext } from "react";
import { themeContext } from "../../Context";

const Contact = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  const form = useRef();
  const [done, setDone] = useState(false);
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_6rygjgq", "template_pzhyvjl", form.current, {
        publicKey: "Jakx7DWBpVc5vZoYi",
      })
      .then(
        () => {
          setDone(true);
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };
  return (
    <div className="contact-form">
      <div className="c-left">
        <div className="awesome">
          <span style={{ color: darkMode ? "white" : "" }}>Get in touch</span>
          <span>Contact me</span>

          <div
            className="blur  c-blur1"
            style={{ backgroundColor: "#62cbe094" }}
          ></div>
        </div>
      </div>
      <div className="c-right">
        <form ref={form} onSubmit={sendEmail}>
          <input
            type="text"
            name="userName"
            placeholder="name"
            className="user"
          />
          <input
            type="email"
            name="userEmail"
            placeholder="email"
            className="user"
          />
          <textarea
            name="message"
            id=""
            className="user"
            placeholder="message"
          ></textarea>
          <input type="submit" value="send" className="btn c-btn" />
          {done && (
            <span className="thanks-msg">Thanks for contacting me 💌</span>
          )}
          <div
            className="blur  s-blur1"
            style={{ backgroundColor: "#62cbe094" }}
          ></div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
