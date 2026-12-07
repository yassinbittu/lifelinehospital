/* Forms -> WhatsApp enquiry. Change the number in ONE place. */
const WHATSAPP_NUMBER = "919676977211"; // country code + number, no "+" or spaces
const openWhatsApp = t => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
const validMobile = v => /^(?:\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));
function handleForm(form, msgEl, req, build) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)), bad = req.filter(n => !(d[n] || "").trim());
    form.querySelectorAll(".bad").forEach(x => x.classList.remove("bad"));
    if (d.mobile && !bad.includes("mobile") && !validMobile(d.mobile)) bad.push("mobile");
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) bad.push("email");
    if (d.date && new Date(d.date) < new Date(new Date().toDateString())) bad.push("date");
    bad.forEach(n => form.elements[n].classList.add("bad"));
    msgEl.className = "fb";
    if (bad.length) { msgEl.classList.add("err"); msgEl.textContent = "Please fix the highlighted fields. Use a valid 10-digit mobile number and a date from today onwards."; return; }
    openWhatsApp(build(d)); form.reset();
    msgEl.classList.add("ok"); msgEl.textContent = "Your enquiry is ready in WhatsApp. Send it to reach our team. This is not a confirmed appointment.";
  });
}
handleForm(document.getElementById("apptForm"), document.getElementById("apptMsg"), ["name","mobile","dept","date"],
  d => `*Appointment Request - Life Line Hospitals*\nName: ${d.name}\nPhone: ${d.mobile}\nEmail: ${d.email||"-"}\nDepartment: ${d.dept}\nPreferred date: ${d.date}\nMessage: ${d.msg||"-"}`);
handleForm(document.getElementById("contactForm"), document.getElementById("contactMsg"), ["name","mobile","msg"],
  d => `*Enquiry - Life Line Hospitals*\nName: ${d.name}\nPhone: ${d.mobile}\nMessage: ${d.msg}`);
document.getElementById("waBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Life Line Hospitals, I would like some information.")}`;
