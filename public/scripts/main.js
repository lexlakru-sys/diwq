const formatSelect = document.querySelector("#format");
const seedlingsInput = document.querySelector("#seedlings");
const totalOutput = document.querySelector("[data-total]");

const numberFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

const updateCalculator = () => {
  if (!formatSelect || !seedlingsInput || !totalOutput) {
    return;
  }

  const selectedOption = formatSelect.options[formatSelect.selectedIndex];
  const price = Number(selectedOption?.dataset.price || 0);
  const min = Number(selectedOption?.dataset.min || 1);
  const count = Math.max(Number(seedlingsInput.value) || 1, min);

  seedlingsInput.value = count;
  const total = price * count;
  const totalInput = document.querySelector("[data-total-input]");
  const value = total > 0 ? numberFormatter.format(total) : "0 ₽";
  totalOutput.textContent = value;
  if (totalInput) {
    totalInput.value = total;
  }
};

if (formatSelect && seedlingsInput) {
  formatSelect.addEventListener("change", updateCalculator);
  seedlingsInput.addEventListener("input", updateCalculator);
  document.addEventListener("DOMContentLoaded", updateCalculator);
}

const handleFormSubmit = async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector(".form-status");
  const formType = form.dataset.form;

  if (!formType) {
    return;
  }

  const formData = new FormData(form);
  if (formType === "individual") {
    const totalField = form.querySelector("[data-total-input]");
    formData.set("totalAmount", totalField ? totalField.value : "0");
  }

  const submitButton = form.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Отправляем...";

  status.textContent = "";
  status.classList.remove("form-status--error", "form-status--success");

  try {
    const response = await fetch(`/form/${formType}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData))
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      const message = result?.errors?.[0]?.msg || result?.message || "Ошибка отправки формы.";
      throw new Error(message);
    }

    status.textContent = result.message || "Заявка отправлена. Спасибо!";
    status.classList.add("form-status--success");
    form.reset();
    updateCalculator();
  } catch (error) {
    status.textContent = error.message;
    status.classList.add("form-status--error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Отправить";
  }
};

document.querySelectorAll("form[data-form]").forEach((form) => {
  form.addEventListener("submit", handleFormSubmit);
});

const navToggle = document.querySelector("[data-nav-toggle]");
const navList = document.querySelector("[data-nav-list]");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navList.dataset.open = String(!expanded);
  });
}

const filterContainer = document.querySelector("[data-story-filter]");
if (filterContainer) {
  const storyItems = document.querySelectorAll("[data-story-type]");
  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) {
      return;
    }

    filterContainer.querySelectorAll(".filter-button").forEach((btn) => {
      btn.classList.remove("filter-button--active");
    });
    button.classList.add("filter-button--active");

    const filter = button.dataset.filter;
    storyItems.forEach((item) => {
      item.style.display = filter === "all" || item.dataset.storyType === filter ? "" : "none";
    });
  });
}

