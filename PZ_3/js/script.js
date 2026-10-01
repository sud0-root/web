const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalForm = document.getElementById("modalForm");
const modalSuccess = document.getElementById("modalSuccess");

function openModal() {
  modalOverlay.classList.add("is-open");
  document.body.classList.add("no-scroll");
}

function closeModal() {
  modalOverlay.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
}

document.querySelectorAll("[data-modal-open]").forEach(function (button) {
  button.addEventListener("click", openModal);
});

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", function (event) {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modalOverlay.classList.contains("is-open")) {
    closeModal();
  }
});

modalForm.addEventListener("submit", function (event) {
  event.preventDefault();
  modalForm.hidden = true;
  modalSuccess.hidden = false;

  setTimeout(function () {
    closeModal();
    modalForm.reset();
    modalForm.hidden = false;
    modalSuccess.hidden = true;
  }, 2000);
});

const burgerBtn = document.getElementById("burgerBtn");
const siteNav = document.getElementById("siteNav");

function closeMenu() {
  siteNav.classList.remove("is-open");
  burgerBtn.classList.remove("is-active");
  burgerBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

burgerBtn.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("is-open");
  burgerBtn.classList.toggle("is-active", isOpen);
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("no-scroll", isOpen);
});

siteNav.querySelectorAll(".nav__link").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

const toTopBtn = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  toTopBtn.classList.toggle("is-visible", window.scrollY > 400);
});

toTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".accordion__header").forEach(function (header) {
  header.addEventListener("click", function () {
    const item = header.parentElement;
    const body = item.querySelector(".accordion__body");
    const isOpen = item.classList.toggle("is-open");

    header.setAttribute("aria-expanded", String(isOpen));
    body.style.maxHeight = isOpen ? body.scrollHeight + "px" : "0px";
  });
});

window.addEventListener("resize", function () {
  document.querySelectorAll(".accordion__item.is-open .accordion__body").forEach(function (body) {
    body.style.maxHeight = body.scrollHeight + "px";
  });
});

const themeToggle = document.getElementById("themeToggle");

try {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("theme-dark");
  }
} catch (error) {

}

themeToggle.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("theme-dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (error) {

  }
});

const galleryMain = document.getElementById("galleryMain");
const galleryThumbs = document.querySelectorAll(".gallery__thumb");

galleryThumbs.forEach(function (thumb) {
  thumb.addEventListener("click", function () {
    if (thumb.classList.contains("is-active")) return;

    galleryThumbs.forEach(function (other) {
      other.classList.remove("is-active");
    });
    thumb.classList.add("is-active");

    galleryMain.classList.add("is-changing");
    setTimeout(function () {
      galleryMain.src = thumb.dataset.full;
      galleryMain.alt = thumb.dataset.alt;
      galleryMain.classList.remove("is-changing");
    }, 200);
  });
});

const contactsForm = document.getElementById("contactsForm");
const formStatus = document.getElementById("formStatus");

contactsForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = contactsForm.elements.name.value.trim();
  const phone = contactsForm.elements.phone.value.trim();
  const email = contactsForm.elements.email.value.trim();
  const agreed = contactsForm.querySelector(".form__checkbox").checked;

  if (!name || !phone || !email) {
    formStatus.textContent = "Заполните обязательные поля: имя, телефон и email.";
    formStatus.classList.add("form__status--error");
    formStatus.hidden = false;
    return;
  }

  if (!agreed) {
    formStatus.textContent = "Подтвердите согласие с политикой конфиденциальности.";
    formStatus.classList.add("form__status--error");
    formStatus.hidden = false;
    return;
  }

  formStatus.textContent = "Спасибо, " + name + "! Заявка отправлена — мы свяжемся с вами в течение 15 минут.";
  formStatus.classList.remove("form__status--error");
  formStatus.hidden = false;
  contactsForm.reset();
});
