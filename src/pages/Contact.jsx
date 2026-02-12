export default function Contact() {
  return <h1 className="text-3xl mt-20 text-center">Contact</h1>;

  fetch("http://localhost:5000/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
});

}
