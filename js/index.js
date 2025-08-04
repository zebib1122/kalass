document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thanks for reaching out! I'll reply soon.");
  this.reset();
});

const text="I'm a full-stack developer with strong expertise in HTML, CSS, JavaScript, and backends like MongoDB and Node.js. I focus on clean design, scalable architecture, and user-first experiences. When I’m not coding, I enjoy mentoring, learning new technologies, and exploring creative ideas.";
  const typingElement = document.getElementById("form-title");
  let typingindex = 0;
  function type() {
    if (typingindex < text.length) {
        typingElement.textContent += text.charAt(typingindex);
        typingindex++;
        setTimeout(type, 100);
    }
 }
  type();