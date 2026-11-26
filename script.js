
const book = new St.PageFlip(
  document.querySelector(".book"),
  {
    width: 350,
    height: 480,
    size: "stretch",
    minWidth: 280,
    maxWidth: 700,
    minHeight: 350,
    maxHeight: 480,
    showCover: true,
    mobileScrollSupport: true
  }
);

book.loadFromHTML(
  document.querySelectorAll(".page")
);
