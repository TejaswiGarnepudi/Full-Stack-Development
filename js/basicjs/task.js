document.addEventListener("DOMContentLoaded", () => {
  let currentStep = 1;
  const steps = document.querySelectorAll(".form-step");

  const nextBtn = document.getElementById("next-btn");
  const prevBtn = document.getElementById("prev-btn");
  const submitBtn = document.getElementById("submit-btn");

  function showStep(step) {
    steps.forEach(s => s.classList.remove("active"));
    document.getElementById(`step-${step}`).classList.add("active");

    prevBtn.style.display = step === 1 ? "none" : "inline-block";
    nextBtn.style.display = step === steps.length ? "none" : "inline-block";
    submitBtn.style.display = step === steps.length ? "inline-block" : "none";
  }

  nextBtn.onclick = () => {
    if (currentStep < steps.length) {
      currentStep++;
      showStep(currentStep);
    }
  };

  prevBtn.onclick = () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  };

  document.getElementById("account-type").addEventListener("change", e => {
    document.getElementById("business-fields")
      .classList.toggle("active", e.target.value === "business");
  });

  document.getElementById("multi-step-form").onsubmit = e => {
    e.preventDefault();
    alert("Form submitted successfully 💙");
  };

  showStep(currentStep);
});
