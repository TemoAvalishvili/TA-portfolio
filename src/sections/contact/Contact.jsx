import contacts from "./data";
import "./contact.css";

const Contact = () => {
  return (
    <section id="contact">
      <h2>Get In Touch</h2>
      <p>Text me a message via any of the links below!</p>
      <div className="container contact__container" data-aos="fade-up">
        {contacts.map((contact) => {
          const isExternal = contact.link.startsWith("http");
          const isEmail = contact.link.startsWith("mailto:");

          return (
            <a
              key={contact.id}
              href={contact.link}
              {...(isExternal && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              {...(isEmail && {
                target: "_self", // force it to behave like a normal link
              })}
            >
              {contact.icon}
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default Contact;
