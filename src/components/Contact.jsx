function Contact() {
  return (
    <section className="contact" id="contact">
      <p className="eyebrow">CONTACT</p>

      <h2>Let's talk.</h2>

      <p>
        All of my projects are available on GitHub.
        I'm always happy to chat.
      </p>

      <div className="contact-buttons">
        <a
          href="mailto:ballamariab@gmail.com"
          className="btn btn-primary"
        >
          Email me
        </a>

        <a
          href="https://github.com/maryballa"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;